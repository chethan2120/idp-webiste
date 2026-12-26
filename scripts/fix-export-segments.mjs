// Runs after `next build` (npm "postbuild").
// Next's static export names segment-prefetch files with path.relative(), which gives "\" on Windows, so
// out/contact/__next.contact.__PAGE__.txt is written as out/contact/__next.contact/__PAGE__.txt and the
// client router's prefetch 404s. This flattens those folders back to the dotted names the client requests.
// On macOS/Linux builds there is nothing to fix and the script does nothing.
import { promises as fs } from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");

async function filesUnder(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await filesUnder(p)));
    else out.push(p);
  }
  return out;
}

async function walk(dir, fixed) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || (dir === OUT && e.name === "_next")) continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const file of await filesUnder(p)) {
        const rel = path.relative(p, file).split(path.sep).join(".");
        await fs.rename(file, path.join(dir, `${e.name}.${rel}`));
        fixed.push(path.relative(OUT, path.join(dir, `${e.name}.${rel}`)));
      }
      await fs.rm(p, { recursive: true, force: true });
    } else {
      await walk(p, fixed);
    }
  }
}

try {
  await fs.access(OUT);
} catch {
  process.exit(0); // no export output (e.g. build failed earlier)
}
const fixed = [];
await walk(OUT, fixed);
if (fixed.length) console.log(`fix-export-segments: renamed ${fixed.length} prefetch file(s):\n  ${fixed.join("\n  ")}`);
