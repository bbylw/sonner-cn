import { useEffect, useState } from "react";

export type Position =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type DocSlug = "getting-started" | "toast" | "toaster" | "styling" | "other";

export type Route = { name: "home" } | { name: "docs"; slug: DocSlug };

export type Theme = "light" | "dark";

export interface DocMeta {
  slug: DocSlug;
  label: string;
  title: string;
  blurb: string;
  group: string;
}

export const DOC_GROUPS: { label: string; slugs: DocSlug[] }[] = [
  { label: "开始", slugs: ["getting-started"] },
  { label: "核心 API", slugs: ["toast", "toaster"] },
  { label: "定制", slugs: ["styling"] },
  { label: "进阶", slugs: ["other"] },
];

export const DOC_PAGES: DocMeta[] = [
  {
    slug: "getting-started",
    label: "快速开始",
    title: "快速开始",
    blurb: "安装 Sonner，挂载 <Toaster />，然后弹出第一条通知。",
    group: "开始",
  },
  {
    slug: "toast",
    label: "toast()",
    title: "toast()",
    blurb: "渲染普通、成功、错误、加载与 Promise 通知，以及每一条可用的选项。",
    group: "核心 API",
  },
  {
    slug: "toaster",
    label: "<Toaster />",
    title: "<Toaster />",
    blurb: "配置通知的停靠位置、主题、展开方式、偏移量与多个 Toaster。",
    group: "核心 API",
  },
  {
    slug: "styling",
    label: "样式与主题",
    title: "样式与主题",
    blurb: "从改一个背景色，到完全 headless 接管每一条通知的外观。",
    group: "定制",
  },
  {
    slug: "other",
    label: "其他用法",
    title: "其他用法",
    blurb: "更新、常驻、手动关闭、读取状态、无障碍与 Shadow DOM。",
    group: "进阶",
  },
];

export const POSITIONS: { value: Position; label: string }[] = [
  { value: "top-left", label: "左上" },
  { value: "top-center", label: "上中" },
  { value: "top-right", label: "右上" },
  { value: "bottom-left", label: "左下" },
  { value: "bottom-center", label: "下中" },
  { value: "bottom-right", label: "右下" },
];

export function isDocSlug(value: string | undefined): value is DocSlug {
  return DOC_PAGES.some((page) => page.slug === value);
}

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, "");
  const [section, slug] = clean.split("/");
  if (section === "docs" && isDocSlug(slug)) {
    return { name: "docs", slug };
  }
  return { name: "home" };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    parseHash(typeof window === "undefined" ? "" : window.location.hash),
  );

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

export function useSiteTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.dataset.theme === "dark"
      ? "dark"
      : "light",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("sonner-cn-theme", theme);
    } catch {
      // 隐私模式下忽略存储失败
    }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return { theme, toggleTheme };
}
