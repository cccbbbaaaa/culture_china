"use client";

import { useEffect } from "react";

/**
 * 进入 /en 路由树时将文档语言切换为 en，离开时恢复 zh-CN
 */
export const EnLangSync = () => {
  useEffect(() => {
    const prev = document.documentElement.lang || "zh-CN";
    document.documentElement.lang = "en";
    return () => {
      document.documentElement.lang = prev;
    };
  }, []);

  return null;
};
