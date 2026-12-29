import { toast } from "sonner";
import { CodeBlock } from "../../components/CodeBlock";
import { Callout, DocHeading, LiveDemo } from "../../components/DocBits";
import { Icon } from "../../components/Icons";

const HEADLESS_CODE = `import { Toaster, toast } from "sonner";

function notify() {
  toast.custom((id) => (
    <div className="my-toast">
      <div className="my-toast__icon">✦</div>
      <div className="my-toast__text">
        <p className="my-toast__title">已同步到 GitHub</p>
        <p className="my-toast__desc">3 个文件已提交到 main 分支。</p>
      </div>
      <button className="my-toast__close" onClick={() => toast.dismiss(id)}>
        关闭
      </button>
    </div>
  ));
}

export default function App() {
  return (
    <>
      <Toaster />
      <button onClick={notify}>同步</button>
    </>
  );
}`;

const GLOBAL_STYLE_CODE = `<Toaster
  toastOptions={{
    style: {
      background: "#fffaf2",
      borderRadius: 14,
    },
  }}
/>

// 也可以只改某一条
toast("Hello World", {
  style: { background: "#fffaf2" },
});`;

const CLASSNAMES_CODE = `<Toaster
  toastOptions={{
    classNames: {
      toast: "my-toast",
      title: "my-toast__title",
      description: "my-toast__desc",
      actionButton: "my-toast__action",
      cancelButton: "my-toast__cancel",
      closeButton: "my-toast__close",
    },
  }}
/>

// 用 Tailwind 时记得加上 ! 前缀提高优先级
<Toaster
  toastOptions={{
    classNames: {
      description: "!text-red-900",
    },
  }}
/>`;

const UNSTYLED_CODE = `toast("Hello World", {
  unstyled: true,
  classNames: {
    toast: "my-toast",
    title: "my-toast__title",
    description: "my-toast__desc",
    actionButton: "my-toast__action",
    cancelButton: "my-toast__cancel",
    closeButton: "my-toast__close",
  },
});`;

const ICONS_CODE = `<Toaster
  icons={{
    success: <SuccessIcon />,
    info: <InfoIcon />,
    warning: <WarningIcon />,
    error: <ErrorIcon />,
    loading: <LoadingIcon />,
  }}
/>

// 单独给某条通知换图标
toast("Hello World", { icon: <SparkIcon /> });

// 去掉图标
toast.success("Hello World", { icon: null });
<Toaster icons={{ success: null }} />`;

const CSS_VARS_CODE = `/* 覆盖浅色主题的默认变量 */
[data-sonner-toaster][data-sonner-theme="light"] {
  --border-radius: 14px;
  --width: 380px;
  --gap: 12px;

  --normal-bg: #fffaf2;
  --normal-border: rgba(23, 19, 15, 0.14);
  --normal-text: #17130f;

  --success-bg: hsl(143, 85%, 96%);
  --success-border: hsl(145, 92%, 87%);
  --success-text: hsl(140, 100%, 27%);

  --error-bg: hsl(359, 100%, 97%);
  --error-border: hsl(359, 100%, 94%);
  --error-text: hsl(360, 100%, 45%);
}

/* 深色主题是独立的一组变量 */
[data-sonner-toaster][data-sonner-theme="dark"] {
  --normal-bg: #17130f;
  --normal-border: rgba(247, 240, 228, 0.16);
  --normal-text: #f7f0e4;
}`;

export default function StylingDoc() {
  return (
    <>
      <p>
        Sonner 的默认外观已经可以直接上线。想改一点细节，或者完全接管视觉，有三条路线可选：用{" "}
        <code>toastOptions</code> 与 CSS 变量做微调；用 <code>unstyled</code>{" "}
        去掉默认样式保留结构；或者用 <code>toast.custom()</code> 完全 headless，渲染你自己的 JSX。
      </p>

      <DocHeading id="headless" slug="styling">
        Headless（推荐）
      </DocHeading>
      <p>
        如果你有成熟的设计系统，推荐直接用 <code>toast.custom()</code>。Sonner
        只负责定位、堆叠、滑动与生命周期，外观完全由你的 JSX 决定，不需要和默认样式打架。
      </p>
      <CodeBlock code={HEADLESS_CODE} lang="tsx" filename="CustomToast.tsx" />
      <LiveDemo
        actions={[
          {
            label: "预览 Headless Toast",
            tone: "primary",
            onClick: () =>
              toast.custom(
                (id) => (
                  <div className="demo-custom">
                    <span className="demo-custom__spark">✦</span>
                    <div className="demo-custom__text">
                      <strong>已同步到 GitHub</strong>
                      <small>3 个文件已提交到 main 分支。</small>
                    </div>
                    <button
                      type="button"
                      className="demo-custom__btn"
                      onClick={() => toast.dismiss(id)}
                    >
                      关闭
                    </button>
                  </div>
                ),
                { duration: 6000 },
              ),
          },
        ]}
      />
      <Callout tone="tip" title="把 toast() 再封装一层">
        实际项目里，可以把 <code>toast.custom()</code> 封装成自己的 <code>notify()</code>{" "}
        函数，统一处理图标、文案与按钮，调用处会更干净。
      </Callout>

      <DocHeading id="global-style" slug="styling">
        全局样式
      </DocHeading>
      <p>
        如果只想改背景色、圆角这类小地方，通过 <code>toastOptions.style</code>{" "}
        给所有通知统一加内联样式；同样的 <code>style</code> 也可以传给单条 <code>toast()</code>。
      </p>
      <CodeBlock code={GLOBAL_STYLE_CODE} lang="tsx" filename="toast-style.tsx" />
      <LiveDemo
        actions={[
          {
            label: "预览内联 style",
            onClick: () =>
              toast("暖纸风格的通知", {
                description: "通过 style 对象直接覆盖背景、边框与圆角。",
                style: {
                  background: "#fffaf2",
                  borderColor: "rgba(23, 19, 15, 0.16)",
                  borderRadius: 14,
                  color: "#17130f",
                },
              }),
          },
        ]}
      />

      <DocHeading id="classnames" slug="styling">
        用 classNames 微调内部元素
      </DocHeading>
      <p>
        <code>classNames</code>{" "}
        可以分别作用到通知内部的各个元素。由于默认样式已经注入，覆盖时通常需要{" "}
        <code>!important</code>（Tailwind 里是 <code>!</code> 前缀）。
      </p>
      <CodeBlock code={CLASSNAMES_CODE} lang="tsx" filename="toast-classnames.tsx" />
      <p>可用的类名键：</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">键名</th>
              <th scope="col">对应元素</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>toast</code>
              </td>
              <td>通知卡片根元素</td>
            </tr>
            <tr>
              <td>
                <code>content</code>
              </td>
              <td>标题与描述的外层容器</td>
            </tr>
            <tr>
              <td>
                <code>title</code>
              </td>
              <td>标题</td>
            </tr>
            <tr>
              <td>
                <code>description</code>
              </td>
              <td>描述文本</td>
            </tr>
            <tr>
              <td>
                <code>icon</code>
              </td>
              <td>图标容器</td>
            </tr>
            <tr>
              <td>
                <code>loader</code>
              </td>
              <td>加载图标</td>
            </tr>
            <tr>
              <td>
                <code>actionButton</code> / <code>cancelButton</code> / <code>closeButton</code>
              </td>
              <td>操作、取消与关闭按钮</td>
            </tr>
            <tr>
              <td>
                <code>success</code> / <code>error</code> / <code>info</code> / <code>warning</code>{" "}
                / <code>loading</code> / <code>default</code>
              </td>
              <td>按通知类型区分的类名</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocHeading id="unstyled" slug="styling">
        Unstyled 模式
      </DocHeading>
      <p>
        给单条通知或 Toaster 的 <code>toastOptions</code> 传 <code>unstyled: true</code>
        ，会移除所有视觉样式，只保留结构与动画，这时用 <code>classNames</code> 就不需要{" "}
        <code>!important</code> 了。
      </p>
      <CodeBlock code={UNSTYLED_CODE} lang="tsx" filename="toast-unstyled.ts" />
      <LiveDemo
        actions={[
          {
            label: "预览 unstyled 通知",
            onClick: () =>
              toast("Unstyled 通知", {
                unstyled: true,
                description: "移除了默认外观，仅保留结构、定位与动画。",
                classNames: {
                  toast: "demo-unstyled",
                  title: "demo-unstyled__title",
                  description: "demo-unstyled__desc",
                },
              }),
          },
        ]}
      />

      <DocHeading id="icons" slug="styling">
        替换或隐藏图标
      </DocHeading>
      <p>
        通过 <code>icons</code> 属性替换默认图标，或者给单条通知传 <code>icon</code>；传{" "}
        <code>null</code> 可以彻底隐藏图标。
      </p>
      <CodeBlock code={ICONS_CODE} lang="tsx" filename="toast-icons.tsx" />
      <LiveDemo
        actions={[
          {
            label: "自定义图标",
            onClick: () =>
              toast("已收藏文章", {
                icon: <Icon name="spark" size={16} />,
              }),
          },
          {
            label: "隐藏图标 (null)",
            onClick: () =>
              toast.success("无图标的成功提示", {
                icon: null,
              }),
          },
        ]}
      />

      <DocHeading id="css-vars" slug="styling">
        CSS 变量与 data 属性
      </DocHeading>
      <p>
        Sonner 的外观由一组 CSS 变量驱动，按主题挂在 <code>[data-sonner-toaster]</code>{" "}
        上。直接在自己的样式表里覆盖这些变量，是最干净的深度定制方式。
      </p>
      <CodeBlock code={CSS_VARS_CODE} lang="css" filename="sonner-theme.css" />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">变量</th>
              <th scope="col">默认值（浅色）</th>
              <th scope="col">说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>--width</code>
              </td>
              <td>
                <code>356px</code>
              </td>
              <td>通知宽度</td>
            </tr>
            <tr>
              <td>
                <code>--gap</code>
              </td>
              <td>
                <code>14px</code>
              </td>
              <td>通知之间的间距</td>
            </tr>
            <tr>
              <td>
                <code>--border-radius</code>
              </td>
              <td>
                <code>8px</code>
              </td>
              <td>圆角</td>
            </tr>
            <tr>
              <td>
                <code>--normal-bg</code> / <code>--normal-border</code> / <code>--normal-text</code>
              </td>
              <td>
                <code>#fff</code> / <code>var(--gray4)</code> / <code>var(--gray12)</code>
              </td>
              <td>普通通知的背景、边框与文字</td>
            </tr>
            <tr>
              <td>
                <code>--success-bg</code> / <code>--success-border</code> /{" "}
                <code>--success-text</code>
              </td>
              <td>浅绿一组</td>
              <td>richColors 开启时的成功配色</td>
            </tr>
            <tr>
              <td>
                <code>--info-*</code> / <code>--warning-*</code> / <code>--error-*</code>
              </td>
              <td>各自的语义色</td>
              <td>richColors 开启时的信息、警告、错误配色</td>
            </tr>
            <tr>
              <td>
                <code>--front-toast-height</code>
              </td>
              <td>运行时计算</td>
              <td>最前面一条通知的高度，用于堆叠偏移</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        除了 CSS 变量，通知元素上还挂着一组 <code>data-*</code> 属性，方便按状态写选择器：
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">属性</th>
              <th scope="col">含义</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>data-sonner-toaster</code>
              </td>
              <td>
                通知列表容器（ol），同时带 <code>data-sonner-theme</code>、
                <code>data-y-position</code>、<code>data-x-position</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>data-sonner-toast</code>
              </td>
              <td>单条通知（li）</td>
            </tr>
            <tr>
              <td>
                <code>data-type</code>
              </td>
              <td>通知类型：success、error、info、warning、loading 等</td>
            </tr>
            <tr>
              <td>
                <code>data-styled</code>
              </td>
              <td>是否应用默认样式；custom 或 unstyled 时为 false</td>
            </tr>
            <tr>
              <td>
                <code>data-mounted</code> / <code>data-visible</code>
              </td>
              <td>入场与可见状态，用于编写进入、退出动画</td>
            </tr>
            <tr>
              <td>
                <code>data-expanded</code> / <code>data-front</code> / <code>data-index</code>
              </td>
              <td>是否展开、是否处于堆叠最前方以及堆叠索引</td>
            </tr>
            <tr>
              <td>
                <code>data-swiping</code> / <code>data-swiped</code> / <code>data-removed</code> /{" "}
                <code>data-swipe-out</code>
              </td>
              <td>滑动中、已滑动、已移除、滑出状态等手势属性</td>
            </tr>
            <tr>
              <td>
                <code>data-rich-colors</code> / <code>data-invert</code> / <code>data-promise</code>{" "}
                / <code>data-dismissible</code>
              </td>
              <td>语义色、反色、Promise 与可关闭状态标记</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
