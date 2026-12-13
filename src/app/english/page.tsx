import { permanentRedirect } from "next/navigation";

/**
 * 英文友好别名入口：https://new.ccsper.com/english → /en
 */
export default function EnglishAliasRedirectPage() {
  permanentRedirect("/en");
}
