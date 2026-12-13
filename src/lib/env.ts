import { z } from "zod";

const LOCAL_DB_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]", "host.docker.internal"]);

export const isLocalDatabaseUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return LOCAL_DB_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
};

const envSchema = z.object({
  // 数据库连接字符串 / Database connection string
  // 优先使用 POSTGRES_URL（Vercel Postgres 自动提供），否则使用 DATABASE_URL
  // Prefer POSTGRES_URL (auto-provided by Vercel Postgres), fallback to DATABASE_URL
  DATABASE_URL: z.string().url(),
  ALLOW_REMOTE_DB_IN_DEV: z.enum(["true", "false"]).optional(),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  SUPABASE_STORAGE_BUCKET: z.string().optional(),
  // 开发环境上传专用独立 Bucket（与读取用的 SUPABASE_STORAGE_BUCKET 分离，避免污染线上媒体）
  SUPABASE_STORAGE_UPLOAD_BUCKET: z.string().optional(),
  ALLOW_PROD_STORAGE_UPLOAD_IN_DEV: z.enum(["true", "false"]).optional(),
  // 管理员账号配置可选；若未配置则后台登录不可用，但前台不受影响
  // Admin credentials are optional; when missing, admin login will be disabled but frontend still works.
  ADMIN_MEDIA_USER: z.string().optional(),
  ADMIN_MEDIA_PASSWORD: z.string().optional(),
  ADMIN_ROOT_USER: z.string().optional(),
  ADMIN_ROOT_PASSWORD: z.string().optional(),
  ADMIN_SESSION_SECRET: z.string().optional(),
});

/**
 * 运行时环境变量（已校验）
 * Runtime env (validated)
 */
export const env = envSchema.parse({
  // Vercel Postgres 提供 POSTGRES_URL，本地开发使用 DATABASE_URL
  // Vercel Postgres provides POSTGRES_URL, local dev uses DATABASE_URL
  DATABASE_URL: process.env.POSTGRES_URL || process.env.DATABASE_URL,
  ALLOW_REMOTE_DB_IN_DEV: process.env.ALLOW_REMOTE_DB_IN_DEV,
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  SUPABASE_STORAGE_BUCKET: process.env.SUPABASE_STORAGE_BUCKET,
  SUPABASE_STORAGE_UPLOAD_BUCKET: process.env.SUPABASE_STORAGE_UPLOAD_BUCKET,
  ALLOW_PROD_STORAGE_UPLOAD_IN_DEV: process.env.ALLOW_PROD_STORAGE_UPLOAD_IN_DEV,
  ADMIN_MEDIA_USER: process.env.ADMIN_MEDIA_USER,
  ADMIN_MEDIA_PASSWORD: process.env.ADMIN_MEDIA_PASSWORD,
  ADMIN_ROOT_USER: process.env.ADMIN_ROOT_USER,
  ADMIN_ROOT_PASSWORD: process.env.ADMIN_ROOT_PASSWORD,
  ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
});

// 防误连护栏：本地开发默认禁止直连远端/生产数据库
if (
  process.env.NODE_ENV === "development" &&
  !isLocalDatabaseUrl(env.DATABASE_URL) &&
  env.ALLOW_REMOTE_DB_IN_DEV !== "true"
) {
  throw new Error(
    "安全拦截：开发环境禁止直连远端数据库。请在 .env.local 中将 DATABASE_URL 和 POSTGRES_URL 指向本地 Docker 开发库（如 postgresql://postgres:postgres@127.0.0.1:5433/culture_china_dev），或运行 `pnpm db:dev:up && pnpm db:dev:sync`。",
  );
}

export interface SafeDatabaseTarget {
  host: string;
  port: string;
  database: string;
  isLocal: boolean;
}

export const getSafeDatabaseTarget = (): SafeDatabaseTarget => {
  const parsed = new URL(env.DATABASE_URL);
  return {
    host: parsed.hostname,
    port: parsed.port || "5432",
    database: parsed.pathname.replace(/^\//, "") || "postgres",
    isLocal: isLocalDatabaseUrl(env.DATABASE_URL),
  };
};
