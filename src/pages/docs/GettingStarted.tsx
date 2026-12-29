import { CodeBlock } from "../../components/CodeBlock";
import { Callout } from "../../components/DocBits";
import { Icon } from "../../components/Icons";

const LAYOUT_CODE = `import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}`;

const FIRST_TOAST_CODE = `import { toast } from "sonner";

export function PublishButton() {
  return (
    <button onClick={() => toast("第一条 Toast 来啦")}>
      弹出通知
    </button>
  );
}`;

const INSTALL_CODE = `pnpm add sonner`;

const AI_CODE = `npx skills@latest add emilkowalski/skills --skill ask-sonner`;

export default function GettingStarted() {
  return (
    <>
      <p>
        Sonner 是一个面向 React 的 Toast 组件。它没有
        Provider、没有全局状态、没有运行时依赖，只需要在应用里放一个 <code>&lt;Toaster /&gt;</code>
        ，然后在任何地方调用 <code>toast()</code>。
      </p>

      <h2 id="install">安装</h2>
      <p>在项目根目录执行：</p>
      <CodeBlock code={INSTALL_CODE} lang="bash" filename="终端" />
      <p>
        使用 npm、Yarn 或 Bun 也可以：<code>npm install sonner</code>、<code>yarn add sonner</code>
        、<code>bun add sonner</code>。组件要求 React 18 或更高版本，已兼容 React 19。
      </p>

      <h2 id="toaster">添加 Toaster</h2>
      <p>
        把 <code>&lt;Toaster /&gt;</code>{" "}
        放进应用里的任意位置——它负责渲染所有通知。放在根布局里最省心，即使是在 Next.js 的 Server
        Component（例如 <code>layout.tsx</code>）里也可以。
      </p>
      <CodeBlock code={LAYOUT_CODE} lang="tsx" filename="app/layout.tsx" />
      <Callout tone="tip" title="只需要一个 Toaster">
        一个应用通常只需要一个 <code>&lt;Toaster /&gt;</code>
        。如果确实需要分区展示，可以渲染多个并用 <code>id</code> 区分，详见{" "}
        <a href="#/docs/toaster">Toaster 文档</a>。
      </Callout>

      <h2 id="first-toast">渲染第一条 Toast</h2>
      <p>
        从 <code>sonner</code> 导入 <code>toast</code>
        ，在事件处理、请求回调、甚至组件外直接调用即可。
      </p>
      <CodeBlock code={FIRST_TOAST_CODE} lang="tsx" filename="PublishButton.tsx" />
      <p>
        第一个参数会成为标题；第二个参数是可选项，用来补充描述、图标、操作按钮、停留时间等。想看看所有可用的方法，继续读{" "}
        <a href="#/docs/toast">toast()</a> 与 <a href="#/docs/toaster">Toaster</a>。
      </p>

      <h2 id="ai">配合 AI 编程助手</h2>
      <p>
        如果你平时用 AI 编程助手写代码，可以安装官方的 <code>/ask-sonner</code> skill，它了解 Sonner
        的安装、样式与常见问题的解法。
      </p>
      <CodeBlock code={AI_CODE} lang="bash" filename="终端" />

      <h2 id="next">下一步</h2>
      <div className="doc-next-grid">
        <a href="#/docs/toast" className="doc-next-card">
          <span className="doc-next-card__icon">
            <Icon name="zap" size={18} />
          </span>
          <strong>toast()</strong>
          <small>成功、错误、Promise、自定义 JSX 与全部选项。</small>
        </a>
        <a href="#/docs/toaster" className="doc-next-card">
          <span className="doc-next-card__icon">
            <Icon name="layers" size={18} />
          </span>
          <strong>&lt;Toaster /&gt;</strong>
          <small>位置、主题、展开方式、偏移量与多 Toaster。</small>
        </a>
        <a href="#/docs/styling" className="doc-next-card">
          <span className="doc-next-card__icon">
            <Icon name="palette" size={18} />
          </span>
          <strong>样式与主题</strong>
          <small>classNames、CSS 变量，以及完全 headless 的写法。</small>
        </a>
      </div>
    </>
  );
}
