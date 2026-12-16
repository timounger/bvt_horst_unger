/**
 * Starts Vitest from the real on-disk spelling of the project folder.
 *
 * Windows editors often open the project as "c:\..." while Vitest loads test
 * files as "C:\...". Started from the lower-case path, Vitest ends up loaded
 * twice and every describe() fails with "reading 'config'". Starting it from
 * the canonical path keeps a single instance. All arguments are passed through.
 *
 * @module
 */
import { spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import path from "node:path";

/** Project folder in the spelling Windows stores on disk (e.g. "C:\..."). */
const cwd = realpathSync.native(process.cwd());
/** Vitest command line entry point inside the project. */
const cli = path.join(cwd, "node_modules", "vitest", "vitest.mjs");

const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], { cwd, stdio: "inherit" });
if (result.error) {
  throw result.error;
}
process.exit(result.status ?? 1);
