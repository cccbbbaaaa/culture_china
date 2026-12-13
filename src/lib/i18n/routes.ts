/**
 * 中英双语路由映射工具
 * Bilingual route mapping utilities (default zh-CN at `/`, English at `/en`).
 */

const EN_SUPPORTED_PATHS = new Set([
  "/",
  "/intro",
  "/intro/mission",
  "/intro/purpose",
  "/intro/faculty",
  "/intro/zhou",
  "/alumni",
  "/alumni/profiles",
  "/admissions",
]);

const ZH_TO_EN_CUSTOM: Record<string, string> = {
  "/curriculum": "/en/curriculum",
  "/curriculum/overview": "/en/curriculum",
};

const EN_TO_ZH_CUSTOM: Record<string, string> = {
  "/en/curriculum": "/curriculum/overview",
};

const normalizePath = (pathname: string | null | undefined): string => {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
};

export const isEnglishPath = (pathname: string | null | undefined): boolean => {
  const normalized = normalizePath(pathname);
  return normalized === "/en" || normalized.startsWith("/en/");
};

export const toEnglishPath = (pathname: string | null | undefined): string => {
  const normalized = normalizePath(pathname);
  if (isEnglishPath(normalized)) return normalized;
  if (normalized === "/") return "/en";
  if (ZH_TO_EN_CUSTOM[normalized]) return ZH_TO_EN_CUSTOM[normalized];
  if (EN_SUPPORTED_PATHS.has(normalized)) return `/en${normalized}`;
  // 中文专属的微信公众号推文列表页（新闻场记、活动推文、校友故事）统一切回英文首页
  return "/en";
};

export const toChinesePath = (pathname: string | null | undefined): string => {
  const normalized = normalizePath(pathname);
  if (!isEnglishPath(normalized)) return normalized;
  if (normalized === "/en") return "/";
  if (EN_TO_ZH_CUSTOM[normalized]) return EN_TO_ZH_CUSTOM[normalized];
  return normalized.slice(3) || "/";
};
