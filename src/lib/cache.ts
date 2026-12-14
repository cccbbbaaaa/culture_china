import { revalidatePath, revalidateTag } from "next/cache";

/**
 * 公开页面与数据层统一缓存标签
 * Shared cache tags for Next.js Data Cache / EdgeOne Pages ISR.
 */
export const CACHE_TAGS = {
  HOME_HERO: "public:home-hero",
  ACTIVITIES_GALLERY: "public:activities-gallery",
  RESOURCES: "public:resources",
  ALUMNI: "public:alumni",
  MEDIA_ASSETS: "public:media-assets",
} as const;

/**
 * 公开页面采用纯静态预渲染（initialRevalidateSeconds: false），由 EdgeOne 静态 CDN 0.1–0.2s 直出，
 * 避免边缘节点冷未命中时触发云函数跨洋查库导致 10s+ 卡死。
 * 后台更新后可通过 EdgeOne Deploy Hook（EDGEONE_DEPLOY_HOOK_URL）自动触发 15 秒全站静默重建。
 */
export const PUBLIC_REVALIDATE_SECONDS: false = false;

export type MediaVariant = "avatar" | "gallery" | "hero";

const VARIANT_WIDTH_MAP: Record<MediaVariant, number> = {
  avatar: 320,
  gallery: 800,
  hero: 1280,
};

/**
 * 构造公开媒体代理 URL（附带受白名单保护的 WebP 缩放参数，显著缩小传输体积并便于 CDN 边缘缓存）
 */
export const buildMediaUrl = (assetId: number, variant?: MediaVariant): string => {
  if (!variant) {
    return `/api/media/${assetId}`;
  }
  return `/api/media/${assetId}?w=${VARIANT_WIDTH_MAP[variant]}&fm=webp`;
};

/**
 * 后台写入成功后统一失效对应前台缓存标签与页面路由，并等待 EdgeOne Deploy Hook 发送完成
 * （避免 Serverless 云函数在返回响应后提前冻结导致异步 POST 被中断）
 */
export const invalidatePublicCache = async (scope: "alumni" | "resources" | "media"): Promise<void> => {
  const triggerDeployHook = async () => {
    const hookUrl = process.env.EDGEONE_DEPLOY_HOOK_URL?.trim();
    if (!hookUrl) return;
    try {
      await fetch(hookUrl, {
        method: "POST",
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // 忽略 deploy hook 网络或超时异常，不影响后台数据库写入结果
    }
  };

  if (scope === "alumni") {
    revalidateTag(CACHE_TAGS.ALUMNI);
    revalidatePath("/alumni");
    revalidatePath("/alumni/profiles");
    revalidatePath("/en/alumni");
    revalidatePath("/en/alumni/profiles");
    await triggerDeployHook();
    return;
  }

  if (scope === "resources") {
    revalidateTag(CACHE_TAGS.RESOURCES);
    revalidatePath("/");
    revalidatePath("/activities");
    revalidatePath("/activities/forum");
    revalidatePath("/activities/visits");
    revalidatePath("/activities/others");
    revalidatePath("/curriculum");
    revalidatePath("/curriculum/news");
    revalidatePath("/alumni");
    revalidatePath("/alumni/stories");
    revalidatePath("/admissions");
    await triggerDeployHook();
    return;
  }

  revalidateTag(CACHE_TAGS.HOME_HERO);
  revalidateTag(CACHE_TAGS.ACTIVITIES_GALLERY);
  revalidateTag(CACHE_TAGS.MEDIA_ASSETS);
  revalidatePath("/");
  revalidatePath("/activities");
  await triggerDeployHook();
};
