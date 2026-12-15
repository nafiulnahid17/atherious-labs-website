/*
 * Byte-range video delivery for the cinematic entrance.
 *
 * Cloudflare Workers static assets answer `Range` requests with a full 200
 * response, which Safari on iPhone/iPad/Mac refuses to play. This route serves
 * the same static files from the Worker's ASSETS binding with proper
 * 206 Partial Content support and long-lived edge caching. It is read-only and
 * limited to the entrance and homepage video files.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

const VERSION = /^v\d{1,3}$/;
const FILE = /^(?:entrance-(?:1080|720|portrait)|home-(?:desktop|mobile))\.(mp4|webm)$/;
const TYPES: Record<string, string> = { mp4: "video/mp4", webm: "video/webm" };
const CACHE_CONTROL = "public, max-age=31536000, immutable";

type AssetFetcher = { fetch: (input: Request | string | URL, init?: RequestInit) => Promise<Response> };
type R2ObjectBody = {
  body: ReadableStream<Uint8Array>;
  size: number;
  httpEtag?: string;
};
type EntranceBucket = {
  get: (key: string) => Promise<R2ObjectBody | null>;
};
type EdgeCache = {
  match: (request: Request) => Promise<Response | undefined>;
  put: (request: Request, response: Response) => Promise<void>;
};

async function loadAsset(url: URL): Promise<{ res: Response; waitUntil?: (p: Promise<unknown>) => void }> {
  try {
    const { env, ctx } = await getCloudflareContext({ async: true });
    const bindings = env as unknown as { ENTRANCE_MEDIA?: EntranceBucket; ASSETS?: AssetFetcher };
    const bucket = bindings.ENTRANCE_MEDIA;
    if (bucket) {
      const parts = url.pathname.split("/");
      const object = await bucket.get(`${parts.at(-2)}/${parts.at(-1)}`);
      if (object) {
        const headers = new Headers({
          "Content-Length": String(object.size),
          "Content-Type": TYPES[url.pathname.endsWith(".webm") ? "webm" : "mp4"],
        });
        if (object.httpEtag) headers.set("ETag", object.httpEtag);
        return {
          res: new Response(object.body, { status: 200, headers }),
          waitUntil: ctx?.waitUntil ? (p) => ctx.waitUntil(p) : undefined,
        };
      }
    }
    const assets = bindings.ASSETS;
    if (assets) {
      const res = await assets.fetch(new Request(url.toString()));
      if (res.ok) {
        return {
          res,
          waitUntil: ctx?.waitUntil ? (p) => ctx.waitUntil(p) : undefined,
        };
      }
    }
  } catch {
    // Not running on Cloudflare (local `next dev` / `next start`).
  }
  return { res: await fetch(url, { cache: "no-store" }) };
}

function parseRange(header: string, size: number): { start: number; end: number } | null | "invalid" {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null; // Unsupported (e.g. multi-range): ignore and send the full file.
  const [, a, b] = match;
  let start: number;
  let end: number;
  if (a === "" && b === "") return "invalid";
  if (a === "") {
    const suffix = Number(b);
    if (suffix === 0) return "invalid";
    start = Math.max(size - suffix, 0);
    end = size - 1;
  } else {
    start = Number(a);
    end = b === "" ? size - 1 : Math.min(Number(b), size - 1);
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) return "invalid";
  return { start, end };
}

function sliceStream(body: ReadableStream<Uint8Array>, start: number, end: number): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  let offset = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        const chunkStart = offset;
        const chunkEnd = offset + value.byteLength - 1;
        offset += value.byteLength;
        if (chunkEnd < start) continue;
        const from = Math.max(start - chunkStart, 0);
        const to = Math.min(end - chunkStart, value.byteLength - 1);
        controller.enqueue(value.subarray(from, to + 1));
        if (chunkEnd >= end) {
          controller.close();
          reader.cancel().catch(() => {});
        }
        return;
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });
}

async function handle(request: Request, params: Promise<{ version: string; file: string }>, headOnly: boolean) {
  const { version, file } = await params;
  const ext = FILE.exec(file)?.[1];
  if (!VERSION.test(version) || !ext) return new Response("Not found", { status: 404 });

  const requestUrl = new URL(request.url);
  const cacheKey = new Request(new URL(`/media/entrance/${version}/${file}`, requestUrl.origin).toString());
  const edgeCache = (globalThis as unknown as { caches?: { default?: EdgeCache } }).caches?.default;

  let full: Response | undefined;
  if (edgeCache) {
    try {
      full = await edgeCache.match(cacheKey);
    } catch {
      full = undefined;
    }
  }

  let waitUntil: ((p: Promise<unknown>) => void) | undefined;
  if (!full) {
    const assetPath = file.startsWith("home-")
      ? file === "home-mobile.mp4" ? "/home/hero-mobile.mp4" : "/home/hero-desktop.mp4"
      : `/intro/${version}/${file}`;
    const loaded = await loadAsset(new URL(assetPath, requestUrl.origin));
    waitUntil = loaded.waitUntil;
    if (!loaded.res.ok || !loaded.res.body) return new Response("Not found", { status: 404 });
    full = loaded.res;
    if (edgeCache && waitUntil) {
      const cacheHeaders = new Headers({
        "Content-Type": TYPES[ext],
        "Cache-Control": CACHE_CONTROL,
        ETag: full.headers.get("etag") ?? `"${version}-${file}"`,
      });
      const length = full.headers.get("content-length");
      if (length) cacheHeaders.set("Content-Length", length);
      const cached = new Response(full.clone().body, { status: 200, headers: cacheHeaders });
      waitUntil(edgeCache.put(cacheKey, cached).catch(() => {}));
    }
  }

  const size = Number(full.headers.get("content-length"));
  const headers = new Headers({
    "Content-Type": TYPES[ext],
    "Accept-Ranges": "bytes",
    "Cache-Control": CACHE_CONTROL,
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
  });
  const etag = full.headers.get("etag");
  if (etag) headers.set("ETag", etag);

  const rangeHeader = request.headers.get("range");
  const range = rangeHeader && Number.isFinite(size) && size > 0 ? parseRange(rangeHeader, size) : null;

  if (range === "invalid") {
    full.body?.cancel().catch(() => {});
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }

  if (!range) {
    if (Number.isFinite(size) && size > 0) headers.set("Content-Length", String(size));
    if (headOnly) {
      full.body?.cancel().catch(() => {});
      return new Response(null, { status: 200, headers });
    }
    return new Response(full.body, { status: 200, headers });
  }

  const { start, end } = range;
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  if (headOnly || !full.body) {
    full.body?.cancel().catch(() => {});
    return new Response(null, { status: 206, headers });
  }
  return new Response(sliceStream(full.body, start, end), { status: 206, headers });
}

export async function GET(request: Request, { params }: { params: Promise<{ version: string; file: string }> }) {
  return handle(request, params, false);
}

export async function HEAD(request: Request, { params }: { params: Promise<{ version: string; file: string }> }) {
  return handle(request, params, true);
}
