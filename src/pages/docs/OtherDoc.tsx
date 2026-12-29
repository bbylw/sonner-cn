import { useRef, useState } from "react";
import { toast, useSonner } from "sonner";
import { CodeBlock } from "../../components/CodeBlock";
import { Callout, DocHeading, Kbd, LiveDemo } from "../../components/DocBits";

const UPDATE_CODE = `const toastId = toast("Sonner");

// 只更新标题，其它属性保持不变
toast("Toast 已更新", { id: toastId });

// 也可以顺手改变类型
toast.success("Toast 已更新", { id: toastId });`;

const CALLBACK_CODE = `toast("事件已创建", {
  onDismiss: (t) => console.log(\`id \${t.id} 被手动关闭\`),
  onAutoClose: (t) => console.log(\`id \${t.id} 自动关闭\`),
});`;

const PERSIST_CODE = `toast("这条通知会一直留在屏幕上", {
  duration: Infinity,
});`;

const DISMISS_CODE = `const toastId = toast("事件已创建");

// 关闭指定通知
toast.dismiss(toastId);

// 不传 id 则关闭全部
toast.dismiss();`;

const USE_SONNER_CODE = `import { toast, useSonner } from "sonner";

function ToastCounter() {
  const { toasts } = useSonner();
  return <span>当前有 {toasts.length} 条通知</span>;
}

// 在 React 之外读取
const active = toast.getToasts(); // 仍在显示的通知
const history = toast.getHistory(); // 包含已关闭的通知，最多保留 100 条`;

const CUSTOM_ELEMENT_CODE = `toast(
  () => (
    <>
      查看{" "}
      <a href="https://sonner.emilkowal.ski/" target="_blank" rel="noreferrer">
        Sonner 文档
      </a>
    </>
  ),
  {
    description: () => <button>这是一个按钮元素</button>,
  },
);`;

const ASTRO_CODE = `import "sonner/dist/styles.css";`;

const SHADOW_DOM_CODE = `document.head.querySelectorAll("style").forEach((styleEl) => {
  if (styleEl.textContent?.includes("[data-sonner-toaster]")) {
    shadowRoot.append(styleEl);
  }
});`;

export default function OtherDoc() {
  const { toasts } = useSonner();
  const [lastCallback, setLastCallback] = useState<string>("等待触发回调…");
  const persistentIdRef = useRef<string | number | null>(null);
  const updateIdRef = useRef<string | number | null>(null);
  const historyCount = toast.getHistory().length;

  return (
    <>
      <p>
        除了弹出一条通知，Sonner
        还提供了一些日常开发里很常用的能力：更新、常驻、手动关闭、读取状态，以及对无障碍与特殊运行环境的支持。
      </p>

      <DocHeading id="update" slug="other">
        更新已有通知
      </DocHeading>
      <p>
        把之前拿到的 <code>id</code> 再传回 <code>toast()</code>
        ，就能原地更新这条通知，只修改你传入的属性。
      </p>
      <CodeBlock code={UPDATE_CODE} lang="tsx" filename="toast-update.ts" />
      <LiveDemo
        actions={[
          {
            label: "1. 创建加载态",
            onClick: () => {
              updateIdRef.current = toast.loading("正在准备数据…", { duration: Infinity });
            },
          },
          {
            label: "2. 原地更新为成功",
            tone: "ok",
            onClick: () => {
              const id = updateIdRef.current ?? "demo-update";
              updateIdRef.current = id;
              toast.success("已原地更新为成功", {
                id,
                description: "同一个 id 复用，没有新建第二条通知。",
                duration: 4000,
              });
            },
          },
        ]}
      />

      <DocHeading id="callbacks" slug="other">
        关闭回调
      </DocHeading>
      <p>
        每条通知都支持 <code>onDismiss</code> 与 <code>onAutoClose</code>：<code>onDismiss</code>{" "}
        在用户点击关闭按钮、滑动关闭或调用 <code>toast.dismiss()</code> 时触发；
        <code>onAutoClose</code> 只在到达 <code>duration</code> 自动消失时触发。
      </p>
      <CodeBlock code={CALLBACK_CODE} lang="tsx" filename="toast-callbacks.ts" />
      <LiveDemo
        status={lastCallback}
        actions={[
          {
            label: "弹出监听回调的通知 (2.5s)",
            tone: "primary",
            onClick: () => {
              toast("等待自动关闭或手动关闭", {
                duration: 2500,
                onDismiss: (t) => setLastCallback(`onDismiss 已触发 (id: ${t.id})`),
                onAutoClose: (t) => setLastCallback(`onAutoClose 已触发 (id: ${t.id})`),
              });
            },
          },
        ]}
      />

      <DocHeading id="persist" slug="other">
        让通知常驻
      </DocHeading>
      <p>
        把 <code>duration</code> 设为 <code>Infinity</code>
        ，通知就不会自动关闭，直到用户操作或你手动调用 <code>toast.dismiss()</code>。
      </p>
      <CodeBlock code={PERSIST_CODE} lang="tsx" filename="toast-persist.ts" />
      <LiveDemo
        actions={[
          {
            label: "弹出常驻通知",
            onClick: () => {
              persistentIdRef.current = toast("这条通知会一直留在屏幕上", {
                description: "点击右侧按钮或关闭图标收起。",
                duration: Infinity,
              });
            },
          },
          {
            label: "关闭该常驻通知",
            tone: "ghost",
            onClick: () => {
              if (persistentIdRef.current !== null) {
                toast.dismiss(persistentIdRef.current);
                persistentIdRef.current = null;
              } else {
                toast.dismiss();
              }
            },
          },
        ]}
      />

      <DocHeading id="dismiss" slug="other">
        手动关闭
      </DocHeading>
      <p>
        每次调用 <code>toast()</code> 都会返回通知 id，之后可以用 <code>toast.dismiss(id)</code>{" "}
        精确关闭；不传参数时会关闭全部通知。
      </p>
      <CodeBlock code={DISMISS_CODE} lang="tsx" filename="toast-dismiss.ts" />

      <DocHeading id="state" slug="other">
        读取通知状态
      </DocHeading>
      <p>
        在 React 组件里使用 <code>useSonner()</code> 订阅当前可见的通知；在组件外则可以直接调用{" "}
        <code>toast.getToasts()</code> 或 <code>toast.getHistory()</code>。
      </p>
      <CodeBlock code={USE_SONNER_CODE} lang="tsx" filename="use-sonner.tsx" />
      <LiveDemo
        title="实时状态订阅"
        status={
          <>
            当前活跃 <strong>{toasts.length}</strong> 条 · 历史记录 <strong>{historyCount}</strong>{" "}
            条
          </>
        }
        actions={[
          { label: "再弹一条", tone: "primary", onClick: () => toast.info("计数器已实时更新") },
          {
            label: "清空全部",
            tone: "ghost",
            disabled: toasts.length === 0,
            onClick: () => toast.dismiss(),
          },
        ]}
      />
      <Callout tone="info" title="getHistory 有上限">
        历史记录最多保留 100
        条已关闭的通知，仍在屏幕上的通知不会被裁剪，避免长时间运行的应用一直持有旧的 JSX。
      </Callout>

      <DocHeading id="custom-elements" slug="other">
        在通知里渲染自定义元素
      </DocHeading>
      <p>
        标题和描述都可以传函数，返回任意 React
        元素，例如链接、按钮或自定义组件。需要完全控制整条通知时，请使用{" "}
        <a href="#/docs/styling">toast.custom()</a>。
      </p>
      <CodeBlock code={CUSTOM_ELEMENT_CODE} lang="tsx" filename="toast-elements.tsx" />

      <DocHeading id="a11y" slug="other">
        无障碍与键盘
      </DocHeading>
      <p>Sonner 在渲染时就考虑到了读屏与键盘用户：</p>
      <ul>
        <li>
          通知区域是一个带 <code>aria-live=&quot;polite&quot;</code> 与{" "}
          <code>aria-relevant=&quot;additions text&quot;</code>{" "}
          的语义化区域，新通知会被温和播报，不会打断用户正在读的内容。
        </li>
        <li>
          默认快捷键是 <Kbd>⌥</Kbd> / <Kbd>Alt</Kbd> + <Kbd>T</Kbd>
          ：展开通知列表并把焦点移到列表内；按 <Kbd>Esc</Kbd> 收起，焦点会归还到之前聚焦的元素。
        </li>
        <li>
          通知列表默认标签为「Notifications + 快捷键」，可以用 <code>containerAriaLabel</code> 或{" "}
          <code>customAriaLabel</code> 改成你需要的语言；关闭按钮的读屏文案通过{" "}
          <code>toastOptions.closeButtonAriaLabel</code> 设置，默认是 <code>Close toast</code>。
        </li>
        <li>
          设置 <code>dismissible: false</code> 的通知不会被滑动、关闭按钮或 <Kbd>Esc</Kbd>{" "}
          关闭，适合必须让用户看到的重要提示；它仍然可以通过 <code>toast.dismiss()</code>{" "}
          以代码方式移除。
        </li>
        <li>
          每条通知都是可聚焦的列表项，<code>focus-visible</code>{" "}
          时有清晰的焦点环；操作按钮在键盘下同样可用。
        </li>
      </ul>

      <DocHeading id="astro" slug="other">
        在 Astro 中使用
      </DocHeading>
      <p>
        如果项目使用 Astro 的视图过渡（View
        Transitions），或者遇到样式丢失的情况，请在布局文件里手动引入样式：
      </p>
      <CodeBlock code={ASTRO_CODE} lang="tsx" filename="Layout.astro" />

      <DocHeading id="shadow-dom" slug="other">
        Shadow DOM 支持
      </DocHeading>
      <p>
        目前 Sonner 的样式会在包加载时插入到 <code>document.head</code>，不会自动进入 Shadow DOM。在
        Shadow DOM 里使用时，需要手动把样式节点复制进去：
      </p>
      <CodeBlock code={SHADOW_DOM_CODE} lang="tsx" filename="shadow-dom.ts" />
    </>
  );
}
