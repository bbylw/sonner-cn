import { useEffect, useState, type ComponentType } from "react";
import { Icon } from "../components/Icons";
import { DOC_GROUPS, DOC_PAGES, DOC_SECTIONS, SONNER_VERSION, type DocSlug } from "../lib/site";
import { useReveal } from "../lib/use-reveal";
import GettingStarted from "./docs/GettingStarted";
import OtherDoc from "./docs/OtherDoc";
import StylingDoc from "./docs/StylingDoc";
import ToastDoc from "./docs/ToastDoc";
import ToasterDoc from "./docs/ToasterDoc";

const PAGE_COMPONENTS: Record<DocSlug, ComponentType> = {
  "getting-started": GettingStarted,
  toast: ToastDoc,
  toaster: ToasterDoc,
  styling: StylingDoc,
  other: OtherDoc,
};

export default function Docs({ slug, anchor }: { slug: DocSlug; anchor?: string }) {
  useReveal([slug]);

  const index = DOC_PAGES.findIndex((page) => page.slug === slug);
  const meta = DOC_PAGES[index] ?? DOC_PAGES[0];
  const Page = PAGE_COMPONENTS[meta.slug];
  const sections = DOC_SECTIONS[meta.slug];
  const prev = index > 0 ? DOC_PAGES[index - 1] : undefined;
  const next = index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : undefined;
  const routeKey = `${slug}:${anchor ?? ""}`;
  const [scrollActive, setScrollActive] = useState<{ key: string; id: string } | null>(null);
  const [showTop, setShowTop] = useState(false);
  const activeId =
    scrollActive?.key === routeKey ? scrollActive.id : (anchor ?? sections[0]?.id ?? "");

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 560);
      const marker = window.scrollY + 132;
      let current = sections[0]?.id ?? "";
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= marker) {
          current = section.id;
        }
      }
      setScrollActive({ key: routeKey, id: current });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections, routeKey]);

  const handleTocClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    const targetHash = `#/docs/${meta.slug}#${sectionId}`;
    window.history.replaceState(null, "", targetHash);
    setScrollActive({ key: routeKey, id: sectionId });
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="docs">
      <div className="wrap docs__shell">
        <aside className="docs__sidebar">
          <nav aria-label="文档目录">
            {DOC_GROUPS.map((group) => (
              <div className="docs__group" key={group.label}>
                <p className="docs__group-label">{group.label}</p>
                <ul>
                  {group.slugs.map((itemSlug) => {
                    const page = DOC_PAGES.find((entry) => entry.slug === itemSlug);
                    if (!page) return null;
                    const active = itemSlug === meta.slug;
                    return (
                      <li key={itemSlug}>
                        <a
                          href={`#/docs/${itemSlug}`}
                          className={active ? "is-active" : undefined}
                          aria-current={active ? "page" : undefined}
                        >
                          {page.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
          <div className="docs__sidebar-foot">
            <p>内容对照 Sonner {SONNER_VERSION} 整理</p>
            <a href="https://github.com/emilkowalski/sonner" target="_blank" rel="noreferrer">
              查看上游源码
            </a>
          </div>
        </aside>

        <article className="doc" key={slug}>
          <header className="doc__header">
            <p className="doc__crumb">
              <a href="#/">首页</a>
              <span>/</span>
              <span>文档</span>
              <span>/</span>
              <span>{meta.label}</span>
            </p>
            <h1>{meta.title}</h1>
            <p className="doc__lede">{meta.blurb}</p>
          </header>

          <div className="doc__body">
            <Page />
          </div>

          <nav className="doc__pager" aria-label="上一篇与下一篇">
            {prev ? (
              <a className="doc__pager-link" href={`#/docs/${prev.slug}`}>
                <small>上一篇</small>
                <strong>{prev.title}</strong>
              </a>
            ) : (
              <span />
            )}
            {next ? (
              <a className="doc__pager-link doc__pager-link--next" href={`#/docs/${next.slug}`}>
                <small>下一篇</small>
                <strong>{next.title}</strong>
              </a>
            ) : (
              <span />
            )}
          </nav>
        </article>

        <aside className="docs__toc" aria-label="本页目录">
          <p className="docs__toc-label">本页目录</p>
          <ul>
            {sections.map((section) => {
              const active = section.id === activeId;
              return (
                <li key={section.id}>
                  <a
                    href={`#/docs/${meta.slug}#${section.id}`}
                    className={active ? "is-active" : undefined}
                    onClick={(event) => handleTocClick(event, section.id)}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
          {showTop ? (
            <button
              type="button"
              className="docs__top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <Icon name="arrow-up" size={14} />
              回到顶部
            </button>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
