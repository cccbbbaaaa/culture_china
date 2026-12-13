/**
 * 本地开发数据库初始化与生产备份快照导入脚本
 * Local Dev DB Bootstrap & Snapshot Restore Script
 *
 * 使用方法 / Usage:
 *   pnpm db:dev:sync                  # 使用 backups/ 中最新的 .sql 备份导入本地 Docker 开发库
 *   pnpm db:dev:sync -- --fresh       # 先从生产库只读拉取一份最新快照，再导入本地开发库
 *   pnpm db:dev:sync -- --file <path> # 指定某个备份文件导入
 *
 * 安全护栏 / Safety Guard:
 * - 强制校验目标数据库必须为 localhost / 127.0.0.1，严禁对任何远端或生产库执行重置/写入。
 */

import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import postgres from "postgres";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

const TABLE_IMPORT_ORDER = [
  "upload_batches",
  "media_assets",
  "alumni_profiles",
  "alumni_educations",
  "alumni_experiences",
  "external_resources",
  "activity_media",
  "faculty",
] as const;

const parseEnvFile = (filePath: string): Record<string, string> => {
  const result: Record<string, string> = {};
  if (!existsSync(filePath)) return result;

  const content = readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match) continue;
    result[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, "");
  }
  return result;
};

const assertLocalDatabaseUrl = (url: string) => {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`无法解析本地开发库连接串: ${url}`);
  }

  if (!LOCAL_HOSTS.has(parsed.hostname.toLowerCase())) {
    throw new Error(
      `安全拦截：restore-dev-db 只允许写入本地开发库（localhost/127.0.0.1），当前目标为 "${parsed.hostname}"，已拒绝执行！`,
    );
  }

  return {
    host: parsed.hostname,
    port: parsed.port || "5432",
    database: parsed.pathname.replace(/^\//, "") || "postgres",
  };
};

const getLatestBackupFile = (): string => {
  const backupDir = join(process.cwd(), "backups");
  if (!existsSync(backupDir)) {
    throw new Error("未找到 backups/ 目录，请先运行 `pnpm db:dev:sync:fresh` 从生产库只读导出快照。");
  }

  const files = readdirSync(backupDir)
    .filter((file) => file.endsWith(".sql"))
    .sort()
    .reverse();

  if (files.length === 0) {
    throw new Error("backups/ 目录下没有 .sql 备份文件，请先运行 `pnpm db:dev:sync:fresh`。");
  }

  return join(backupDir, files[0]);
};

const extractInsertsByTable = (sqlContent: string): Map<string, string[]> => {
  const inserts = new Map<string, string[]>();
  const len = sqlContent.length;
  let pos = 0;

  while (pos < len) {
    // 跳过行首空白与注释行
    if (sqlContent.startsWith("--", pos)) {
      const nl = sqlContent.indexOf("\n", pos);
      pos = nl === -1 ? len : nl + 1;
      continue;
    }

    if (!sqlContent.startsWith('INSERT INTO "', pos)) {
      const nl = sqlContent.indexOf("\n", pos);
      pos = nl === -1 ? len : nl + 1;
      continue;
    }

    const tableEnd = sqlContent.indexOf('"', pos + 13);
    if (tableEnd === -1) break;
    const tableName = sqlContent.slice(pos + 13, tableEnd);

    // 使用严格的单引号状态机定位真正的语句结束分号
    const start = pos;
    let inSingleQuote = false;
    let i = tableEnd + 1;

    while (i < len) {
      const ch = sqlContent[i];
      if (inSingleQuote) {
        if (ch === "'") {
          if (i + 1 < len && sqlContent[i + 1] === "'") {
            i += 2;
            continue;
          }
          inSingleQuote = false;
        }
      } else {
        if (ch === "'") {
          inSingleQuote = true;
        } else if (ch === ";") {
          i += 1;
          break;
        }
      }
      i += 1;
    }

    const stmt = sqlContent.slice(start, i).trim();
    const list = inserts.get(tableName) ?? [];
    list.push(stmt);
    inserts.set(tableName, list);

    // 推进到下一行
    const nl = sqlContent.indexOf("\n", i);
    pos = nl === -1 ? len : nl + 1;
  }

  return inserts;
};

async function main() {
  const args = process.argv.slice(2);
  const wantFreshBackup = args.includes("--fresh");
  const fileArgIndex = args.indexOf("--file");
  const customFile = fileArgIndex >= 0 ? args[fileArgIndex + 1] : undefined;

  const localEnv = parseEnvFile(join(process.cwd(), ".env.local"));
  const devDatabaseUrl =
    process.env.DEV_DATABASE_URL || localEnv.POSTGRES_URL || localEnv.DATABASE_URL;

  if (!devDatabaseUrl) {
    console.error("❌ 未在 .env.local 中找到本地开发库连接串（DATABASE_URL / POSTGRES_URL）。");
    process.exit(1);
  }

  const target = assertLocalDatabaseUrl(devDatabaseUrl);

  if (wantFreshBackup) {
    console.log("📥 正在从生产库只读拉取最新备份快照...");
    // 注意：backup-database.ts 仅读 .env（生产库）执行只读导出，不修改生产数据
    execSync("pnpm tsx scripts/backup-database.ts", {
      stdio: "inherit",
      env: { ...process.env, DATABASE_URL: "", POSTGRES_URL: "" },
    });
  }

  const backupFile = customFile ? resolve(process.cwd(), customFile) : getLatestBackupFile();
  if (!existsSync(backupFile)) {
    console.error(`❌ 指定的备份文件不存在: ${backupFile}`);
    process.exit(1);
  }

  console.log("🛠️  开始初始化本地开发数据库...");
  console.log(`   目标开发库: ${target.host}:${target.port}/${target.database}`);
  console.log(`   快照文件:   ${backupFile}\n`);

  const sql = postgres(devDatabaseUrl, { max: 1 });

  try {
    console.log("1/4 重置本地开发库 public schema...");
    await sql.unsafe("DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public;");

    console.log("2/4 使用 Drizzle Schema 同步表结构与索引...");
    execSync("pnpm exec drizzle-kit push --force", {
      stdio: "inherit",
      env: {
        ...process.env,
        DATABASE_URL: devDatabaseUrl,
        POSTGRES_URL: devDatabaseUrl,
      },
    });

    console.log("\n3/4 导入快照数据...");
    const sqlContent = readFileSync(backupFile, "utf8");
    const insertsByTable = extractInsertsByTable(sqlContent);

    await sql.begin(async (tx) => {
      // 允许兼容历史快照中可能存在的孤立外键顺序，事务结束后自动恢复 origin
      await tx.unsafe("SET LOCAL session_replication_role = 'replica';");

      for (const table of TABLE_IMPORT_ORDER) {
        const statements = insertsByTable.get(table) ?? [];
        for (const stmt of statements) {
          await tx.unsafe(stmt);
        }
        console.log(`   - ${table}: 导入 ${statements.length} 行`);
      }
    });

    console.log("\n4/4 重置自增序列并核验行数...");
    for (const table of TABLE_IMPORT_ORDER) {
      await sql.unsafe(
        `SELECT setval(pg_get_serial_sequence('public.${table}', 'id'), COALESCE((SELECT MAX(id) FROM "${table}"), 1), (SELECT COUNT(*) > 0 FROM "${table}"));`,
      );
      const countRows = await sql.unsafe(`SELECT COUNT(*)::int AS count FROM "${table}";`);
      const count = countRows[0]?.count ?? 0;
      console.log(`   ✓ ${table}: ${count} 条记录`);
    }

    console.log("\n✅ 本地开发数据库已准备就绪，可以安全运行 `pnpm dev` 进行联调！");
  } finally {
    await sql.end();
  }
}

main().catch((error: unknown) => {
  console.error("❌ 初始化本地开发库失败:", error instanceof Error ? error.message : error);
  process.exit(1);
});
