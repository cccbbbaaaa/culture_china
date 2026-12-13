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
 * 默认公开数据缓存周期（秒）：7 天长期边缘热缓存，后台写入会立即触发主动失效
 */
export const PUBLIC_REVALIDATE_SECONDS = 604800;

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
 * 后台写入成功后统一失效对应前台缓存标签与页面路由
 */
export const invalidatePublicCache = (scope: "alumni" | "resources" | "media") => {
  if (scope === "alumni") {
    revalidateTag(CACHE_TAGS.ALUMNI);
    revalidatePath("/alumni");
    revalidatePath("/alumni/profiles");
    revalidatePath("/en/alumni");
    revalidatePath("/en/alumni/profiles");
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
    return;
  }

  revalidateTag(CACHE_TAGS.HOME_HERO);
  revalidateTag(CACHE_TAGS.ACTIVITIES_GALLERY);
  revalidateTag(CACHE_TAGS.MEDIA_ASSETS);
  revalidatePath("/");
  revalidatePath("/activities");
};
