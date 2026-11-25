import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FROM_SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Project root: REPO_ROOT or WORKSPACE if set, otherwise this repository. */
export function repoRoot() {
  return process.env.REPO_ROOT || process.env.WORKSPACE || FROM_SCRIPT;
}

/** System temp directory, honoring TMPDIR when the platform sets it. */
export function tmpDir() {
  return process.env.TMPDIR || process.env.TEMP || tmpdir();
}
