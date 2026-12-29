import { createContext, useCallback, useContext, useEffect, useState } from "react";

export const SONNER_VERSION = "2.0.8";
export const SONNER_GZIP_SIZE = "≈ 14.3 KB";

export const HOME_SECTIONS = ["features", "playground", "code", "docs"] as const;
export type HomeSection = (typeof HOME_SECTIONS)[number];

export type Position =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type DocSlug = "getting-started" | "toast" | "toaster" | "styling" | "other";

export type Route =
  | { name: "home"; anchor?: string }
  | { name: "docs"; slug: DocSlug; anchor?: string };

export type Theme = "light" | "dark";

export interface DocMeta {
  slug: DocSlug;
  label: string;
  title: string;
  blurb: string;
  group: string;
}

export interface DocSection {
  id: string;
  label: string;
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

export const DOC_SECTIONS: Record<DocSlug, DocSection[]> = {
  "getting-started": [
    { id: "install", label: "安装" },
    { id: "toaster", label: "添加 Toaster" },
    { id: "first-toast", label: "渲染第一条 Toast" },
    { id: "ai", label: "配合 AI 编程助手" },
    { id: "next", label: "下一步" },
  ],
  toast: [
    { id: "render", label: "渲染一条通知" },
    { id: "types", label: "语义类型" },
    { id: "action", label: "操作与取消" },
    { id: "promise", label: "Promise 通知" },
    { id: "custom", label: "自定义与 Headless" },
    { id: "api", label: "选项参考" },
  ],
  toaster: [
    { id: "basic", label: "基础用法" },
    { id: "expand", label: "展开与可见数量" },
    { id: "position", label: "停靠位置" },
    { id: "multiple", label: "多个 Toaster" },
    { id: "offset", label: "自定义偏移量" },
    { id: "theme", label: "动态主题" },
    { id: "hotkey", label: "快捷键与无障碍" },
    { id: "api", label: "属性参考" },
  ],
  styling: [
    { id: "headless", label: "Headless（推荐）" },
    { id: "global-style", label: "全局样式" },
    { id: "classnames", label: "用 classNames 微调内部元素" },
    { id: "unstyled", label: "Unstyled 模式" },
    { id: "icons", label: "替换或隐藏图标" },
    { id: "css-vars", label: "CSS 变量与 data 属性" },
  ],
  other: [
    { id: "update", label: "更新已有通知" },
    { id: "callbacks", label: "关闭回调" },
    { id: "persist", label: "让通知常驻" },
    { id: "dismiss", label: "手动关闭" },
    { id: "state", label: "读取通知状态" },
    { id: "custom-elements", label: "在通知里渲染自定义元素" },
    { id: "a11y", label: "无障碍与键盘" },
    { id: "astro", label: "在 Astro 中使用" },
    { id: "shadow-dom", label: "Shadow DOM 支持" },
  ],
};

export const POSITIONS: { value: Position; label: string }[] = [
  { value: "top-left", label: "左上" },
  { value: "top-center", label: "上中" },
  { value: "top-right", label: "右上" },
  { value: "bottom-left", label: "左下" },
  { value: "bottom-center", label: "下中" },
  { value: "bottom-right", label: "右下" },
];

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

export const PACKAGE_MANAGERS: PackageManager[] = ["pnpm", "npm", "yarn", "bun"];

export function getInstallCommand(pm: PackageManager): string {
  switch (pm) {
    case "npm":
      return "npm install sonner";
    case "yarn":
      return "yarn add sonner";
    case "bun":
      return "bun add sonner";
    case "pnpm":
    default:
      return "pnpm add sonner";
  }
}

export interface PackageManagerContextValue {
  pm: PackageManager;
  setPm: (pm: PackageManager) => void;
}

export const PackageManagerContext = createContext<PackageManagerContextValue>({
  pm: "pnpm",
  setPm: () => {},
});

export function usePackageManager(): PackageManagerContextValue {
  return useContext(PackageManagerContext);
}

const PM_STORAGE_KEY = "sonner-cn-pm";

export function readStoredPackageManager(): PackageManager {
  try {
    const saved = localStorage.getItem(PM_STORAGE_KEY);
    if (saved && PACKAGE_MANAGERS.includes(saved as PackageManager)) {
      return saved as PackageManager;
    }
  } catch {
    // 隐私模式下忽略存储读取失败
  }
  return "pnpm";
}

export function writeStoredPackageManager(pm: PackageManager): void {
  try {
    localStorage.setItem(PM_STORAGE_KEY, pm);
  } catch {
    // 隐私模式下忽略存储写入失败
  }
}

export function isDocSlug(value: string | undefined): value is DocSlug {
  return DOC_PAGES.some((page) => page.slug === value);
}

export function isHomeSection(value: string | undefined): value is HomeSection {
  return HOME_SECTIONS.includes(value as HomeSection);
}

export function parseHash(hash: string): Route {
  const withoutHash = hash.startsWith("#") ? hash.slice(1) : hash;
  const anchorIndex = withoutHash.indexOf("#");
  const rawPath = anchorIndex >= 0 ? withoutHash.slice(0, anchorIndex) : withoutHash;
  const hasLeadingSlash = rawPath.startsWith("/");
  const pathPart = rawPath.replace(/^\/+/, "");
  const anchorPart = anchorIndex >= 0 ? withoutHash.slice(anchorIndex + 1).trim() : "";
  const anchor = anchorPart.length > 0 ? anchorPart : undefined;

  if (pathPart === "" && anchor && isHomeSection(anchor)) {
    return { name: "home", anchor };
  }

  if (!hasLeadingSlash && anchorIndex === -1 && isHomeSection(pathPart)) {
    return { name: "home", anchor: pathPart };
  }

  const [section, slug] = pathPart.split("/");
  if (section === "docs") {
    if (!slug) {
      return { name: "docs", slug: "getting-started", anchor };
    }
    if (isDocSlug(slug)) {
      return { name: "docs", slug, anchor };
    }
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

const THEME_STORAGE_KEY = "sonner-cn-theme";

function readStoredTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // 隐私模式下忽略存储读取失败
  }
  return null;
}

function syncThemeDom(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.content = theme === "dark" ? "#100e0c" : "#f4efe6";
  }
}

export function useSiteTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.dataset.theme === "dark"
      ? "dark"
      : "light",
  );

  useEffect(() => {
    syncThemeDom(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined" || !("matchMedia" in window)) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme() === null) {
        setTheme(event.matches ? "dark" : "light");
      }
    };
    mq.addEventListener("change", onSystemChange);
    return () => mq.removeEventListener("change", onSystemChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // 隐私模式下忽略存储写入失败
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
