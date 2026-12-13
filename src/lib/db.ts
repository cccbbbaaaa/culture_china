import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/db/schema";
import { env } from "@/lib/env";

const createUnavailableDb = () => {
  return new Proxy(
    {},
    {
      get() {
        throw new Error("Database is not configured. Set POSTGRES_URL/DATABASE_URL for server rendering.");
      },
    },
  );
};

/**
 * 数据库实例（惰性：无 DATABASE_URL 时不在 import 阶段崩溃）
 * Lazy DB init: don't crash at import time when DATABASE_URL is missing.
 */
export const db = env.DATABASE_URL
  ? drizzle(
      postgres(env.DATABASE_URL, {
        max: 5, // 支持构建期与并发查询 / Allow concurrent queries during static build & admin
        connect_timeout: 15, // 避免跨洋丢包导致连接无限挂起 / Prevent indefinite hang on cross-border timeout
        idle_timeout: 20,
      }),
      { schema },
    )
  : (createUnavailableDb() as unknown as ReturnType<typeof drizzle>);


