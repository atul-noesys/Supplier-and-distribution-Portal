/**
 * Cloudflare Pages build for Next.js 16 + @cloudflare/next-on-pages.
 *
 * Next.js 16 emits /_global-error as a Node.js serverless function.
 * global-error.tsx must be a Client Component, so `export const runtime = 'edge'`
 * is ignored by Next — and next-on-pages only ignores /_error, not /_global-error.
 *
 * Flow: vercel build → drop incompatible _global-error funcs → next-on-pages --skip-build
 */
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const functionsDir = join(root, ".vercel", "output", "functions");

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: true,
    env: process.env,
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function ensureVercelProjectJson() {
  const dir = join(root, ".vercel");
  const projectJson = join(dir, "project.json");
  if (existsSync(projectJson)) return;
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    projectJson,
    JSON.stringify({
      projectId: "_",
      orgId: "_",
      settings: { framework: "nextjs" },
    }),
  );
}

function removeGlobalErrorFunctions(dir) {
  if (!existsSync(dir)) return 0;
  let removed = 0;
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (!statSync(fullPath).isDirectory()) continue;
    if (entry.includes("_global-error") && entry.endsWith(".func")) {
      rmSync(fullPath, { recursive: true, force: true });
      console.log(`⚡️ Removed incompatible Node function: ${entry}`);
      removed += 1;
    } else {
      removed += removeGlobalErrorFunctions(fullPath);
    }
  }
  return removed;
}

ensureVercelProjectJson();
run("npx", ["vercel", "build"]);
const removed = removeGlobalErrorFunctions(functionsDir);
if (removed === 0) {
  console.log("⚡️ No _global-error Node functions found to remove.");
}
run("npx", ["@cloudflare/next-on-pages", "--skip-build"]);
