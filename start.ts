#!/usr/bin/env bun
/**
 * Cocktail Barman - Single Start Script
 *
 * Runs both the API server and the frontend dev server.
 *
 * Usage:
 *   bun run start.ts
 *
 * Or make it executable:
 *   chmod +x start.ts
 *   ./start.ts
 */

import { spawn, type Subprocess } from "bun";
import { resolve } from "path";

const ROOT = import.meta.dir;
const WEB_DIR = resolve(ROOT, "src/web");

// Colors for console output
const colors = {
  api: "\x1b[36m",    // Cyan
  web: "\x1b[35m",    // Magenta
  info: "\x1b[33m",   // Yellow
  reset: "\x1b[0m",
};

function log(prefix: string, color: string, message: string) {
  const lines = message.trim().split("\n");
  for (const line of lines) {
    if (line.trim()) {
      console.log(`${color}[${prefix}]${colors.reset} ${line}`);
    }
  }
}

async function streamOutput(proc: Subprocess, prefix: string, color: string) {
  const reader = proc.stdout?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    log(prefix, color, decoder.decode(value));
  }
}

async function streamError(proc: Subprocess, prefix: string, color: string) {
  const reader = proc.stderr?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    log(prefix, color, decoder.decode(value));
  }
}

async function main() {
  console.log(`
${colors.info}╔═══════════════════════════════════════════════════════════╗
║           🍹 Cocktail Barman - Starting...                ║
╚═══════════════════════════════════════════════════════════╝${colors.reset}
`);

  // Start API server
  log("INFO", colors.info, "Starting API server...");
  const api = spawn({
    cmd: ["bun", "run", "server.ts"],
    cwd: ROOT,
    stdout: "pipe",
    stderr: "pipe",
    env: { ...process.env },
  });

  // Start frontend dev server
  log("INFO", colors.info, "Starting frontend dev server...");
  const web = spawn({
    cmd: ["bun", "run", "dev"],
    cwd: WEB_DIR,
    stdout: "pipe",
    stderr: "pipe",
    env: { ...process.env },
  });

  // Stream outputs
  streamOutput(api, "API", colors.api);
  streamError(api, "API", colors.api);
  streamOutput(web, "WEB", colors.web);
  streamError(web, "WEB", colors.web);

  // Wait a bit then show URLs
  await new Promise(r => setTimeout(r, 2000));

  console.log(`
${colors.info}╔═══════════════════════════════════════════════════════════╗
║  🍹 Cocktail Barman is running!                           ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  Frontend:  http://localhost:5173                         ║
║  API:       http://localhost:3001                         ║
║                                                           ║
║  Press Ctrl+C to stop both servers                        ║
╚═══════════════════════════════════════════════════════════╝${colors.reset}
`);

  // Handle shutdown
  process.on("SIGINT", () => {
    log("INFO", colors.info, "Shutting down...");
    api.kill();
    web.kill();
    process.exit(0);
  });

  process.on("SIGTERM", () => {
    api.kill();
    web.kill();
    process.exit(0);
  });

  // Wait for processes
  await Promise.all([api.exited, web.exited]);
}

main().catch(console.error);
