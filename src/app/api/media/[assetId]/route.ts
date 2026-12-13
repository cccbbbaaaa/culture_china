import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import { z } from "zod";

import { getCachedMediaStoragePath } from "@/lib/cached-queries";
import { env } from "@/lib/env";
import { getSupabaseAdminClient, getSupabaseBucketName } from "@/lib/storage";

export const runtime = "nodejs";

const paramsSchema = z.object({
  assetId: z.string().regex(/^\d+$/, "assetId must be a number"),
});

// 白名单宽度，防止任意尺寸参数造成缓存穿透或 CPU 滥用
const ALLOWED_WIDTHS = new Set([320, 480, 800, 1280]);

const parseTargetWidth = (raw: string | null): number | null => {
  if (!raw) return null;
  const parsed = Number.parseInt(raw, 10);
  return ALLOWED_WIDTHS.has(parsed) ? parsed : null;
};

/**
 * 通过服务端代理读取 Supabase Storage 图片，支持受白名单保护的 WebP 缩放压缩与长周期边缘缓存。
 *
 * - URL: /api/media/:assetId(?w=320&fm=webp)
 * - 仅允许访问已入库的 media_assets 记录（assetId 不可变，新上传会分配新 ID）
 */
export async function GET(req: NextRequest, ctx: { params: { assetId: string } }) {
  const parsed = paramsSchema.safeParse(ctx.params);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid asset id" }, { status: 400 });
  }

  const assetId = Number(parsed.data.assetId);
  const storagePath = await getCachedMediaStoragePath(assetId);

  if (!storagePath) {
    return NextResponse.json({ error: "Media asset not found" }, { status: 404 });
  }

  const supabase = getSupabaseAdminClient();
  const readBucket = getSupabaseBucketName();
  const uploadBucket = env.SUPABASE_STORAGE_UPLOAD_BUCKET?.trim();

  let { data, error } = await supabase.storage.from(readBucket).download(storagePath);
  if ((error || !data) && uploadBucket && uploadBucket !== readBucket) {
    const fallback = await supabase.storage.from(uploadBucket).download(storagePath);
    data = fallback.data;
    error = fallback.error;
  }

  if (error || !data) {
    return NextResponse.json(
      { error: `Failed to download media: ${error?.message ?? "unknown error"}` },
      { status: 502 },
    );
  }

  const targetWidth = parseTargetWidth(req.nextUrl.searchParams.get("w"));
  const wantWebp = req.nextUrl.searchParams.get("fm") === "webp";

  const sourceBuffer = Buffer.from(await data.arrayBuffer());
  let outputBuffer: Buffer = sourceBuffer;
  let contentType = data.type || "application/octet-stream";

  if ((targetWidth !== null || wantWebp) && contentType.startsWith("image/") && !contentType.includes("svg")) {
    try {
      let pipeline = sharp(sourceBuffer).rotate();
      if (targetWidth !== null) {
        pipeline = pipeline.resize({
          width: targetWidth,
          withoutEnlargement: true,
        });
      }
      if (wantWebp) {
        outputBuffer = await pipeline.webp({ quality: 80 }).toBuffer();
        contentType = "image/webp";
      } else {
        outputBuffer = await pipeline.jpeg({ quality: 82 }).toBuffer();
        contentType = "image/jpeg";
      }
    } catch {
      // 压缩异常时优雅降级返回原图，保证页面不破图
      outputBuffer = sourceBuffer;
    }
  }

  return new NextResponse(new Uint8Array(outputBuffer), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(outputBuffer.byteLength),
      // assetId 不可变：浏览器缓存 7 天，CDN/EdgeOne 边缘节点缓存 30 天，过期后 1 年内先返回旧缓存再后台异步刷新
      "Cache-Control": "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=31536000",
      "CDN-Cache-Control": "public, max-age=2592000, stale-while-revalidate=31536000",
    },
  });
}
