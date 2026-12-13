"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ImageLightbox } from "@/components/shared/image-lightbox";
import { isEnglishPath } from "@/lib/i18n/routes";

export const Footer = () => {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isEn = isEnglishPath(pathname);

  return (
    <footer className="mt-auto bg-ink text-canvas">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* 项目信息 / About */}
        <div>
          <h3 className="mb-4 font-serif text-lg font-semibold">{isEn ? "About the Program" : "关于我们"}</h3>
          {isEn ? (
            <p className="text-sm leading-relaxed text-canvas/80">
              Morningside Cultural China Scholars Program
              <br />
              Zhejiang University · Hangzhou, China
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-canvas/80">
              晨兴文化中国人才计划
              <br />
              Morningside Cultural China Scholars Program
            </p>
          )}
        </div>

        {/* 快速链接 / Quick Links */}
        <div>
          <h3 className="mb-4 font-serif text-lg font-semibold">{isEn ? "Quick Links" : "快速链接"}</h3>
          <ul className="space-y-2 text-sm">
            {isEn ? (
              <>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/intro">
                    About the Program
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/intro/faculty">
                    Faculty & Mentors
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/alumni">
                    Scholars & Alumni
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/admissions">
                    Selection & Impact
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/intro">
                    计划介绍
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/alumni">
                    学员风采
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/admissions">
                    招生信息
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* 关注我们 / Connect */}
        <div>
          <h3 className="mb-4 font-serif text-lg font-semibold">{isEn ? "Connect" : "关注我们"}</h3>
          <div className="flex items-start space-x-4">
            <ImageLightbox
              alt={isEn ? "Official WeChat QR Code" : "微信公众号二维码 / WeChat QR"}
              className="h-28 w-28"
              locale={isEn ? "en" : "zh"}
              src="/images/branding/wechat_code.jpg"
              thumbSize={112}
            />
            <div className="text-base text-canvas/80">
              <p className="mb-2">{isEn ? "Official WeChat" : "微信公众号"}</p>
              <p className="text-sm leading-relaxed">
                {isEn
                  ? "Scan to follow Zhejiang University Cultural China updates on WeChat."
                  : "扫码关注官方公众号，获取最新动态"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 版权信息 / Copyright */}
      <div className="border-t border-canvas/10">
        <div className="mx-auto max-w-screen-2xl px-4 py-6 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-canvas/60">
            {isEn
              ? `© ${new Date().getFullYear()} Morningside Cultural China Scholars Program, Zhejiang University. All rights reserved.`
              : `© ${new Date().getFullYear()} 晨兴文化中国人才计划. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
};
