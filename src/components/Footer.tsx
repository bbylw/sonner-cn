import { DOC_GROUPS, DOC_PAGES } from "../lib/site";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <a className="brand" href="#/">
            <BrandMark size={28} />
            <span className="brand__name">Sonner</span>
          </a>
          <p>
            有主见的 React Toast 组件。本站是非官方文档与示例站，内容对照{" "}
            <a href="https://github.com/emilkowalski/sonner" target="_blank" rel="noreferrer">
              emilkowalski/sonner
            </a>{" "}
            的源码与官方文档整理，组件本身遵循 MIT 许可。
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
                Sonner 官网
              </a>
            </li>
            <li>
              <a href="https://github.com/emilkowalski/sonner" target="_blank" rel="noreferrer">
                GitHub 仓库
              </a>
            </li>
            <li>
              <a href="https://www.npmjs.com/package/sonner" target="_blank" rel="noreferrer">
                npm 包
              </a>
            </li>
            <li>
              <a
                href="https://emilkowal.ski/ui/building-a-toast-component"
                target="_blank"
                rel="noreferrer"
              >
                作者的设计笔记
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap site-footer__bottom">
        <span>© 2026 Sonner</span>
        <span className="site-footer__sig">轻轻一弹，消息抵达。</span>
      </div>
    </footer>
  );
}
