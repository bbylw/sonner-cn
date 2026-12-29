import { useEffect, useState } from "react";
import type { Route, Theme } from "../lib/site";
import { Icon } from "./Icons";

interface HeaderProps {
  route: Route;
  theme: Theme;
  onToggleTheme: () => void;
  onSection: (id: string) => void;
}

const SECTION_LINKS = [
  { id: "features", label: "特性" },
  { id: "playground", label: "调参台" },
  { id: "code", label: "代码" },
];

export function Header({ route, theme, onToggleTheme, onSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSection = (id: string) => {
    setMenuOpen(false);
    onSection(id);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap site-header__inner">
        <a className="brand" href="#/" aria-label="Sonner 中文网首页">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="30" height="30">
              <rect width="64" height="64" rx="16" fill="#17130f" />
              <rect x="13" y="18" width="38" height="10" rx="5" fill="#ff5a2b" />
              <rect x="13" y="32" width="28" height="8" rx="4" fill="#f7f0e4" opacity=".88" />
              <rect x="13" y="44" width="17" height="6" rx="3" fill="#f7f0e4" opacity=".42" />
              <circle cx="46.5" cy="36" r="3.5" fill="#ffb340" />
            </svg>
          </span>
          <span className="brand__name">Sonner</span>
          <span className="brand__tag">中文</span>
        </a>

        <nav className="site-nav" aria-label="主导航">
          {SECTION_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className="site-nav__link"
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
          <span className="version-pill">
            <i aria-hidden="true" />
            v2.0.8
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

      {menuOpen ? (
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
              GitHub 仓库 ↗
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
