import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { env } from "@/lib/env";

let supabaseClient: SupabaseClient | null = null;

export const getSupabaseAdminClient = () => {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase Storage credentials are missing. Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }

  if (!supabaseClient) {
    supabaseClient = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false },
    });
  }

  return supabaseClient;
};

/**
 * 读取媒体使用的 Bucket（开发环境默认可只读线上 Bucket 以正常预览图片）
 */
export const getSupabaseBucketName = () => {
  return env.SUPABASE_STORAGE_BUCKET || "media";
};

/**
 * 上传媒体使用的 Bucket（开发环境必须隔离到独立 Dev Bucket，防止污染生产存储）
 */
export const getSupabaseUploadBucketName = () => {
  const readBucket = getSupabaseBucketName();
  const uploadBucket = env.SUPABASE_STORAGE_UPLOAD_BUCKET?.trim();

  if (process.env.NODE_ENV === "development") {
    if (uploadBucket && uploadBucket !== readBucket) {
      return uploadBucket;
    }

    if (env.ALLOW_PROD_STORAGE_UPLOAD_IN_DEV !== "true") {
      throw new Error(
        `安全拦截：开发环境禁止直接向生产存储桶 "${readBucket}" 上传文件。请在 .env.local 中设置独立的 SUPABASE_STORAGE_UPLOAD_BUCKET（如 "media-dev"）。`,
      );
    }
  }

  return uploadBucket || readBucket;
};

/**
 * 获取媒体资源的可访问 URL（优先 Signed URL）
 * Get an accessible media URL (prefer signed URL).
 *
 * - 默认生成 1 小时有效期的 Signed URL，兼容私有 bucket
 * - 仅在服务端调用 / Server-side only
 */
export const getSignedMediaUrl = async (storagePath: string, expiresInSeconds = 60 * 60) => {
  const supabase = getSupabaseAdminClient();
  const bucket = getSupabaseBucketName();

  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(storagePath, expiresInSeconds);
  if (error || !data?.signedUrl) {
    throw new Error(`Failed to create signed URL: ${error?.message ?? "unknown error"}`);
  }

  return data.signedUrl;
};
