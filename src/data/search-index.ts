import { DOC_PAGES, DOC_SECTIONS, type DocSlug } from "../lib/site";

export interface SearchEntry {
  id: string;
  title: string;
  desc: string;
  category: string;
  href: string;
  keywords: string;
}

const API_ENTRIES: SearchEntry[] = [
  {
    id: "api-toast-promise",
    title: "toast.promise()",
    desc: "传入 Promise 或工厂函数，自动切换加载、成功与失败状态，支持 finally 与 unwrap()。",
    category: "核心 API",
    href: "#/docs/toast#promise",
    keywords: "promise loading success error finally unwrap 异步 请求",
  },
  {
    id: "api-toast-custom",
    title: "toast.custom()",
    desc: "用完全自定义的 JSX 渲染通知，保留堆叠、滑动与生命周期。",
    category: "核心 API",
    href: "#/docs/toast#custom",
    keywords: "custom headless jsx 无样式 自定义",
  },
  {
    id: "api-toast-dismiss",
    title: "toast.dismiss(id?)",
    desc: "关闭指定 id 的通知；不传参数则关闭全部通知。",
    category: "核心 API",
    href: "#/docs/other#dismiss",
    keywords: "dismiss close 关闭 清空",
  },
  {
    id: "api-toast-action",
    title: "action / cancel",
    desc: "为通知添加主操作或取消按钮，支持 event.preventDefault() 保持打开。",
    category: "toast() 选项",
    href: "#/docs/toast#action",
    keywords: "action cancel button preventDefault 撤销 按钮",
  },
  {
    id: "api-rich-colors",
    title: "richColors",
    desc: "为 success、error、warning、info 通知启用语义背景色与文字色。",
    category: "Toaster 属性",
    href: "#/docs/toaster#api",
    keywords: "richColors 语义色 颜色 绿色 红色 警告 信息",
  },
  {
    id: "api-expand",
    title: "expand / visibleToasts",
    desc: "控制默认展开通知列表以及同时最多显示的通知条数（默认 3）。",
    category: "Toaster 属性",
    href: "#/docs/toaster#expand",
    keywords: "expand visibleToasts 展开 堆叠 条数",
  },
  {
    id: "api-close-button",
    title: "closeButton / closeButtonAriaLabel",
    desc: "为通知显示关闭按钮，通过 toastOptions.closeButtonAriaLabel 自定义读屏标签。",
    category: "Toaster 属性",
    href: "#/docs/toaster#api",
    keywords: "closeButton closeButtonAriaLabel 关闭按钮 无障碍 aria",
  },
  {
    id: "api-invert",
    title: "invert",
    desc: "反转默认通知配色：在浅色界面里显示深色通知，反之亦然。",
    category: "Toaster 属性",
    href: "#/docs/toaster#api",
    keywords: "invert 反色 深色 浅色 对比",
  },
  {
    id: "api-offset",
    title: "offset / mobileOffset",
    desc: "配置桌面端（默认 24px）与小屏（默认 16px）距离视口边缘的偏移量。",
    category: "Toaster 属性",
    href: "#/docs/toaster#offset",
    keywords: "offset mobileOffset 偏移 边距 移动端 手机",
  },
  {
    id: "api-swipe",
    title: "swipeDirections / dismissible",
    desc: "自定义允许滑动关闭的方向，或将某条通知设为不可手动关闭。",
    category: "Toaster 属性",
    href: "#/docs/toaster#api",
    keywords: "swipeDirections dismissible 滑动 手势 关闭",
  },
  {
    id: "api-multi-toaster",
    title: "多 Toaster (id / toasterId)",
    desc: "一个页面渲染多个 Toaster 并通过 toasterId 精确投递通知。",
    category: "进阶",
    href: "#/docs/toaster#multiple",
    keywords: "id toasterId multi 多个 分区",
  },
  {
    id: "api-use-sonner",
    title: "useSonner() / getToasts() / getHistory()",
    desc: "订阅当前活跃通知或在 React 之外读取通知列表与历史记录（最多 100 条）。",
    category: "进阶",
    href: "#/docs/other#state",
    keywords: "useSonner getToasts getHistory 状态 订阅 历史",
  },
  {
    id: "api-unstyled",
    title: "unstyled / classNames",
    desc: "移除默认样式并按内部元素键名精准附加类名（如 Tailwind）。",
    category: "样式定制",
    href: "#/docs/styling#unstyled",
    keywords: "unstyled classNames tailwind 样式 类名 important",
  },
  {
    id: "api-css-vars",
    title: "CSS 变量与 data-* 属性",
    desc: "覆盖 --border-radius、--width、--normal-bg 等变量，或按状态属性定制。",
    category: "样式定制",
    href: "#/docs/styling#css-vars",
    keywords: "css 变量 variable data-sonner-toast data-mounted theme",
  },
  {
    id: "api-astro",
    title: "Astro 样式引入",
    desc: "在 Astro View Transitions 中显式引入 sonner/dist/styles.css。",
    category: "进阶",
    href: "#/docs/other#astro",
    keywords: "astro view transitions styles.css",
  },
  {
    id: "api-shadow-dom",
    title: "Shadow DOM 支持",
    desc: "把 head 中的 Sonner style 节点复制到 shadowRoot 内。",
    category: "进阶",
    href: "#/docs/other#shadow-dom",
    keywords: "shadow dom web component shadowRoot",
  },
  {
    id: "api-hotkey",
    title: "hotkey / containerAriaLabel",
    desc: "修改展开通知列表的快捷键（默认 Alt/⌥ + T）与读屏标签。",
    category: "无障碍",
    href: "#/docs/toaster#hotkey",
    keywords: "hotkey keyboard alt t esc 快捷键 无障碍 aria",
  },
];

const HOME_ENTRIES: SearchEntry[] = [
  {
    id: "home-features",
    title: "特性一览",
    desc: "堆叠、Promise、手势与键盘、可定制性与无障碍。",
    category: "首页",
    href: "#/#features",
    keywords: "features 特性 bento 优势",
  },
  {
    id: "home-playground",
    title: "实时调参台",
    desc: "实时切换停靠位置、主题、语义色、反色、间距、偏移量与连发堆叠。",
    category: "首页",
    href: "#/#playground",
    keywords: "playground 调参台 实时 演示 预览",
  },
  {
    id: "home-code",
    title: "代码示例",
    desc: "基础用法、Promise 状态、自定义样式与多 Toaster 的可运行示例。",
    category: "首页",
    href: "#/#code",
    keywords: "code snippet 示例 代码 运行",
  },
];

function buildSectionEntries(): SearchEntry[] {
  const items: SearchEntry[] = [];
  (Object.keys(DOC_SECTIONS) as DocSlug[]).forEach((slug) => {
    const page = DOC_PAGES.find((entry) => entry.slug === slug);
    if (!page) return;
    DOC_SECTIONS[slug].forEach((section) => {
      items.push({
        id: `sec-${slug}-${section.id}`,
        title: section.label,
        desc: `${page.title} · 小节`,
        category: page.label,
        href: `#/docs/${slug}#${section.id}`,
        keywords: `${page.title} ${page.blurb} ${section.id} ${section.label}`,
      });
    });
  });
  return items;
}

export const SEARCH_INDEX: SearchEntry[] = [
  ...DOC_PAGES.map((page) => ({
    id: `page-${page.slug}`,
    title: page.title,
    desc: page.blurb,
    category: page.group,
    href: `#/docs/${page.slug}`,
    keywords: `${page.slug} ${page.label} ${page.title} ${page.blurb} ${page.group}`,
  })),
  ...API_ENTRIES,
  ...HOME_ENTRIES,
  ...buildSectionEntries(),
];

export function searchEntries(query: string): SearchEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return SEARCH_INDEX.filter(
      (item) => item.id.startsWith("page-") || item.id.startsWith("home-"),
    ).slice(0, 8);
  }

  const terms = normalized.split(/\s+/).filter(Boolean);
  return SEARCH_INDEX.map((item) => {
    const title = item.title.toLowerCase();
    const desc = item.desc.toLowerCase();
    const keywords = item.keywords.toLowerCase();
    const haystack = `${title} ${desc} ${keywords} ${item.category.toLowerCase()}`;

    if (!terms.every((term) => haystack.includes(term))) {
      return null;
    }

    let score = 0;
    for (const term of terms) {
      if (title === term) score += 120;
      else if (title.startsWith(term)) score += 60;
      else if (title.includes(term)) score += 35;
      else if (keywords.includes(term)) score += 18;
      else if (desc.includes(term)) score += 10;
    }
    if (item.id.startsWith("page-")) score += 8;
    if (item.id.startsWith("api-")) score += 5;
    return { item, score };
  })
    .filter((entry): entry is { item: SearchEntry; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((entry) => entry.item);
}
