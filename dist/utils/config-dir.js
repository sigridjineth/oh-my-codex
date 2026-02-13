import { homedir } from "node:os";
import { join } from "node:path";
export function getConfigDir() {
    return process.env.CODEX_CONFIG_DIR || join(homedir(), ".codex");
}
//# sourceMappingURL=config-dir.js.map