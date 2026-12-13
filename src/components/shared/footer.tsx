"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Mail, MapPin, Phone } from "lucide-react";

import { ImageLightbox } from "@/components/shared/image-lightbox";
import { OFFICIAL_CONTACT } from "@/lib/contact-info";
import { isEnglishPath } from "@/lib/i18n/routes";

export const Footer = () => {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isEn = isEnglishPath(pathname);

  return (
    <footer className="mt-auto bg-ink text-canvas">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* 项目信息与官方联络 / About & Contact */}
        <div>
          <h3 className="mb-4 font-serif text-lg font-semibold">
            {isEn ? "About & Contact" : "关于我们与联络方式"}
          </h3>
          {isEn ? (
            <p className="text-sm leading-relaxed text-canvas/85">
              Zhejiang University Morningside Cultural China Scholars Program
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-canvas/85">
              浙江大学晨兴文化中国人才计划
              <br />
              <span className="text-xs text-canvas/65">
                Zhejiang University Morningside Cultural China Scholars Program
              </span>
            </p>
          )}

          <ul className="mt-4 space-y-2.5 text-sm text-canvas/75">
            <li className="flex items-start gap-2.5">
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent/85" />
              <a
                className="transition-colors hover:text-accent"
                href={`mailto:${OFFICIAL_CONTACT.email}`}
              >
                {OFFICIAL_CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent/85" />
              <a
                className="transition-colors hover:text-accent"
                href={OFFICIAL_CONTACT.telHref}
              >
                {OFFICIAL_CONTACT.tel}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent/85" />
              <span className="leading-relaxed">
                {isEn ? OFFICIAL_CONTACT.addressEn : OFFICIAL_CONTACT.addressZh}
              </span>
            </li>
          </ul>
        </div>

        {/* 快速链接 / Quick Links */}
        <div>
          <h3 className="mb-4 font-serif text-lg font-semibold">{isEn ? "Quick Links" : "快速链接"}</h3>
          <ul className="space-y-2.5 text-sm">
            {isEn ? (
              <>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/intro" prefetch={false}>
                    About the Program
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/curriculum" prefetch={false}>
                    Curriculum & Experience
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/intro/faculty" prefetch={false}>
                    Our Mentors
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/alumni" prefetch={false}>
                    Scholars & Alumni
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/en/admissions" prefetch={false}>
                    Selection & Impact
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/intro" prefetch={false}>
                    计划介绍
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/curriculum/overview" prefetch={false}>
                    课程体系
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/intro/faculty" prefetch={false}>
                    师资嘉宾
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/alumni" prefetch={false}>
                    学员风采
                  </Link>
                </li>
                <li>
                  <Link className="text-canvas/80 transition-colors hover:text-accent" href="/admissions" prefetch={false}>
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
              alt={isEn ? "Official WeChat QR Code" : "微信公众号二维码"}
              className="h-28 w-28"
              locale={isEn ? "en" : "zh"}
              src="/images/branding/wechat_code.jpg"
              thumbSize={112}
            />
            <div className="text-base text-canvas/80">
              <p className="mb-2">{isEn ? "Official WeChat" : "微信公众号"}</p>
              <p className="text-sm leading-relaxed text-canvas/75">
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
              ? `© ${new Date().getFullYear()} Zhejiang University Morningside Cultural China Scholars Program. All rights reserved.`
              : `© ${new Date().getFullYear()} 浙江大学晨兴文化中国人才计划. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
};
