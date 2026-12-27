import { getCloudflareContext } from "@opennextjs/cloudflare";
import { services } from "../../catalogue";

type Bindings = {
  INQUIRY_LIMIT: {
    limit(input: { key: string }): Promise<{ success: boolean }>;
  };
  INQUIRIES: {
    prepare(sql: string): {
      bind(...values: string[]): {
        run(): Promise<{ success: boolean; meta: { changes: number } }>;
      };
    };
  };
};
export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (Number(request.headers.get("content-length")) > 20000) return fail(413);
  const raw = await request.text();
  if (raw.length > 20000) return fail(413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400);
  }
  if (!body || typeof body !== "object" || body.fax) return fail(400);
  const field = (key: string) =>
    typeof body[key] === "string" ? String(body[key]).trim() : "";
  const name = field("name"),
    email = field("email").toLowerCase(),
    company = field("company"),
    service = field("service"),
    idea = field("idea");
  if (
    !name ||
    name.length > 100 ||
    company.length > 120 ||
    email.length > 254 ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
    !idea ||
    idea.length > 3000 ||
    !(service === "General inquiry" || services.some(([s]) => s === service))
  )
    return fail(400);
  try {
    const { env } = getCloudflareContext() as unknown as { env: Bindings };
    const allowed = await env.INQUIRY_LIMIT.limit({
      key: request.headers.get("cf-connecting-ip") || "unknown",
    });
    if (!allowed.success) return fail(429);
    const id = crypto.randomUUID();
    const result = await env.INQUIRIES.prepare(
      "INSERT INTO inquiries(id,name,email,company,service,idea) VALUES(?,?,?,?,?,?)",
    )
      .bind(id, name, email, company, service, idea)
      .run();
    if (!result.success || result.meta.changes !== 1) return fail(503);
    return Response.json(
      { ok: true, reference: id.slice(0, 8).toUpperCase() },
      { status: 201 },
    );
  } catch {
    return fail(503);
  }
}
