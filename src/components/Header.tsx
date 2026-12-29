import { useEffect, useState } from "react";
import { SONNER_VERSION, type Route, type Theme } from "../lib/site";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icons";

interface HeaderProps {
  route: Route;
  theme: Theme;
  onToggleTheme: () => void;
  onSection: (id: string) => void;
  onOpenSearch: () => void;
}

const SECTION_LINKS = [
  { id: "features", label: "特性" },
  { id: "playground", label: "调参台" },
  { id: "code", label: "代码" },
];

export function Header({ route, theme, onToggleTheme, onSection, onOpenSearch }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const routeKey = `${route.name}:${route.name === "docs" ? route.slug : ""}:${route.anchor ?? ""}`;
  const [openRouteKey, setOpenRouteKey] = useState<string | null>(null);
  const menuOpen = openRouteKey === routeKey;
  const setMenuOpen = (next: boolean | ((open: boolean) => boolean)) => {
    setOpenRouteKey((current) => {
      const isOpen = current === routeKey;
      const shouldOpen = typeof next === "function" ? next(isOpen) : next;
      return shouldOpen ? routeKey : null;
    });
  };
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const isMac =
    typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || "");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      if (route.name === "docs") {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
      } else {
        setProgress(0);
      }

      if (route.name === "home") {
        const marker = window.scrollY + 140;
        let current: string | null = null;
        for (const link of SECTION_LINKS) {
          const el = document.getElementById(link.id);
          if (el && el.offsetTop <= marker) {
            current = link.id;
          }
        }
        const docsTeaser = document.getElementById("docs");
        if (docsTeaser && docsTeaser.offsetTop <= marker) {
          current = null;
        }
        setActiveSection(current);
      } else {
        setActiveSection(null);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [route]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenRouteKey(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleSection = (id: string) => {
    setMenuOpen(false);
    onSection(id);
  };

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="wrap site-header__inner">
          <a className="brand" href="#/" aria-label="Sonner 首页">
            <BrandMark size={30} />
            <span className="brand__name">Sonner</span>
          </a>

          <nav className="site-nav" aria-label="主导航">
            {SECTION_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                className={`site-nav__link${activeSection === link.id ? " is-active" : ""}`}
                onClick={() => handleSection(link.id)}
              >
                {link.label}
              </button>
            ))}
            <a
              className={`site-nav__link${route.name === "docs" ? " is-active" : ""}`}
              href="#/docs/getting-started"
            >
              文档
            </a>
            <a
              className="site-nav__link site-nav__link--icon"
              href="https://github.com/emilkowalski/sonner"
              target="_blank"
              rel="noreferrer"
              aria-label="Sonner 的 GitHub 仓库"
            >
              <Icon name="github" size={17} />
            </a>
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="search-trigger"
              onClick={onOpenSearch}
              aria-label="打开站内搜索"
              title={`搜索文档 (${isMac ? "⌘K" : "Ctrl+K"})`}
            >
              <Icon name="search" size={15} />
              <span className="search-trigger__label">搜索</span>
              <kbd className="search-trigger__kbd">{isMac ? "⌘K" : "Ctrl K"}</kbd>
            </button>
            <span className="version-pill">
              <i aria-hidden="true" />v{SONNER_VERSION}
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
              title={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
            </button>
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={19} />
            </button>
          </div>
        </div>

        {route.name === "docs" ? (
          <div className="header-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        ) : null}
      </header>

      {menuOpen ? (
        <>
          <div
            className="mobile-menu-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <div className="mobile-menu">
            <div className="wrap mobile-menu__inner">
              {SECTION_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  className="mobile-menu__link"
                  onClick={() => handleSection(link.id)}
                >
                  {link.label}
                </button>
              ))}
              <a
                className="mobile-menu__link"
                href="#/docs/getting-started"
                onClick={() => setMenuOpen(false)}
              >
                文档
              </a>
              <a
                className="mobile-menu__link"
                href="https://github.com/emilkowalski/sonner"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                GitHub 仓库
              </a>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
