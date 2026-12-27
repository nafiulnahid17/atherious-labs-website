import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";

const videos = {
  desktop: "aca3cc2b291893af9f528084a0ed89ca83deee823e2d1d7d6eafedd2c8f2d343",
  mobile: "01c7cc2e618b4511a7bb619f1bdb3a88e2150c96108fff8f05652c54adc5067a",
};
const out = "public/media/entrance/v2";
mkdirSync(out, { recursive: true });
// Store the source in parts for transfer. Serve one fast-start MP4 per orientation.
for (const [name, checksum] of Object.entries(videos)) {
  const mp4 = Buffer.concat(["00", "01", "02"].map(part =>
    readFileSync(`media/entrance/v2/${name}.bin${part}`)
  ));
  if (createHash("sha256").update(mp4).digest("hex") !== checksum) {
    throw new Error("Invalid entrance video: " + name);
  }
  writeFileSync(`${out}/${name}.mp4`, mp4);
}
