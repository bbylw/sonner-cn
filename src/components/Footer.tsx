import { DOC_GROUPS, DOC_PAGES } from "../lib/site";
import { Icon } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <a className="brand" href="#/">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="28" height="28">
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
          <p>
            有主见的 React Toast 组件。本站是面向中文开发者的非官方文档与示例站，内容译写自{" "}
            <a href="https://github.com/emilkowalski/sonner" target="_blank" rel="noreferrer">
              emilkowalski/sonner
            </a>{" "}
            官方文档，组件本身遵循 MIT 许可。
          </p>
          <p className="site-footer__built">
            用 <strong>Vite+ 1.12</strong> 与 <strong>pnpm</strong> 构建 · React 19 · TypeScript
          </p>
        </div>

        <div className="site-footer__col">
          <h4>文档</h4>
          <ul>
            {DOC_GROUPS.map((group) =>
              group.slugs.map((slug) => {
                const page = DOC_PAGES.find((item) => item.slug === slug);
                if (!page) return null;
                return (
                  <li key={slug}>
                    <a href={`#/docs/${slug}`}>{page.label}</a>
                  </li>
                );
              }),
            )}
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>资源</h4>
          <ul>
            <li>
              <a href="https://sonner.emilkowal.ski/" target="_blank" rel="noreferrer">
                Sonner 官网 <Icon name="arrow-up-right" size={12} />
              </a>
            </li>
            <li>
              <a href="https://github.com/emilkowalski/sonner" target="_blank" rel="noreferrer">
                GitHub 仓库 <Icon name="arrow-up-right" size={12} />
              </a>
            </li>
            <li>
              <a href="https://www.npmjs.com/package/sonner" target="_blank" rel="noreferrer">
                npm 包 <Icon name="arrow-up-right" size={12} />
              </a>
            </li>
            <li>
              <a
                href="https://emilkowal.ski/ui/building-a-toast-component"
                target="_blank"
                rel="noreferrer"
              >
                作者的设计笔记 <Icon name="arrow-up-right" size={12} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap site-footer__bottom">
        <span>© 2026 Sonner 中文网</span>
        <span className="site-footer__sig">轻轻一弹，消息抵达。</span>
      </div>
    </footer>
  );
}
