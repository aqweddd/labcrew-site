// 기본 양식 기능을 로컬에서 개발할 때만 사용하는 초기화 스크립트.
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { readWranglerConfig } from "./wrangler-config.mjs";

const cfg = readWranglerConfig();
const db = cfg.d1_databases?.[0]?.database_name;
if (!db) process.exit(0);
for (const file of ["scripts/starter-schema.sql", "seed.sql"]) {
  if (!existsSync(file)) continue;
  const r = spawnSync("npx", ["wrangler", "d1", "execute", db, "--local", `--file=${file}`], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
