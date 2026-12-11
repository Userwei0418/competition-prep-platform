import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);

let port = process.env.PORT || "3000";
let hostname = "0.0.0.0";

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg.startsWith("--port=")) {
    port = arg.slice("--port=".length);
  } else if ((arg === "--port" || arg === "-p") && args[i + 1]) {
    port = args[i + 1];
    i += 1;
  } else if (arg.startsWith("--host=")) {
    hostname = arg.slice("--host=".length);
  } else if (arg.startsWith("--hostname=")) {
    hostname = arg.slice("--hostname=".length);
  } else if ((arg === "--host" || arg === "-H" || arg === "--hostname") && args[i + 1]) {
    hostname = args[i + 1];
    i += 1;
  }
}

const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [nextBin, "dev", "-p", port, "-H", hostname], {
  cwd: projectRoot,
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_TELEMETRY_DISABLED: "1",
  },
});

// Prewarm the root route once the server starts listening so cold-start compilation completes early.
let warmupTimer = null;
let attempts = 0;
function tryWarmup() {
  attempts += 1;
  if (attempts > 30 || child.exitCode !== null) return;
  const req = http.get({ host: "127.0.0.1", port: Number(port) || 3000, path: "/", timeout: 15000 }, res => {
    res.resume();
  });
  req.on("error", () => {
    warmupTimer = setTimeout(tryWarmup, 500);
    warmupTimer.unref();
  });
  req.on("timeout", () => {
    req.destroy();
  });
}
warmupTimer = setTimeout(tryWarmup, 800);
warmupTimer.unref();

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    if (warmupTimer) clearTimeout(warmupTimer);
    child.kill(sig);
  });
}

child.on("exit", (code, signal) => {
  if (warmupTimer) clearTimeout(warmupTimer);
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
