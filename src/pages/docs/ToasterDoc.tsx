import { toast } from "sonner";
import { CodeBlock } from "../../components/CodeBlock";
import {
  Callout,
  DocHeading,
  Kbd,
  LiveDemo,
  PropTable,
  type PropRow,
} from "../../components/DocBits";
import { useToasterConfig } from "../../lib/toaster-config";

const BASIC_CODE = `import { Toaster } from "sonner";

export default function App() {
  return (
    <>
      <Toaster
        position="bottom-right"
        richColors
        closeButton
        duration={4000}
      />
      {/* 你的应用 */}
    </>
  );
}`;

const EXPAND_CODE = `// 悬停时展开；这里把可见数量从默认的 3 条调到 9 条
<Toaster expand visibleToasts={9} />`;

const POSITION_CODE = `// 可选位置：
// top-left、top-center、top-right
// bottom-left、bottom-center、bottom-right
<Toaster position="top-center" />`;

const MULTI_CODE = `<Toaster id="global" position="top-right" />
<Toaster id="canvas" position="bottom-left" />

toast("全局通知", { toasterId: "global" });
toast.success("画布已保存", {
  toasterId: "canvas",
  description: "这条提示只会出现在左下角。",
});`;

const OFFSET_CODE = `// 四边统一 16px
<Toaster offset={16} />

// 四边统一 10vh
<Toaster offset="10vh" />

// 底部 24px，左右 16px
<Toaster offset={{ bottom: "24px", right: "16px", left: "16px" }} />

// 小屏（< 600px）时底部 16px，其余沿用默认值
<Toaster mobileOffset={{ bottom: "16px" }} />`;

const THEME_CODE = `"use client";

import { Toaster as SonnerToaster, type ToasterProps } from "sonner";
import { useTheme } from "next-themes";

export function Toaster() {
  const { resolvedTheme } = useTheme();

  return (
    <SonnerToaster theme={resolvedTheme as ToasterProps["theme"]} />
  );
}`;

const HOTKEY_CODE = `// 改成 ⌘ / Ctrl + K 展开
<Toaster hotkey={["metaKey", "KeyK"]} />

// 自定义读屏标签
<Toaster
  containerAriaLabel="站内通知"
  customAriaLabel="站内通知，按 Alt+T 展开"
/>`;

const TOASTER_PROPS: PropRow[] = [
  {
    name: "theme",
    type: '"light" | "dark" | "system"',
    defaultValue: '"light"',
    desc: "通知的配色主题。设为 system 时跟随系统 prefers-color-scheme 并实时响应切换。",
  },
  {
    name: "position",
    type: "Position",
    defaultValue: '"bottom-right"',
    desc: "停靠位置：top-left、top-center、top-right、bottom-left、bottom-center、bottom-right。",
  },
  {
    name: "richColors",
    type: "boolean",
    defaultValue: "false",
    desc: "为成功、错误、警告、信息等类型启用语义背景色与文字色。",
  },
  {
    name: "expand",
    type: "boolean",
    defaultValue: "false",
    desc: "默认展开所有可见通知，而不是只在悬停或聚焦时展开。",
  },
  {
    name: "visibleToasts",
    type: "number",
    defaultValue: "3",
    desc: "同时最多显示的通知数量，超出的会折叠在堆叠中。",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "—",
    desc: "为这个 Toaster 命名，配合 toast(..., { toasterId }) 使用，支持多个 Toaster 共存。",
  },
  {
    name: "closeButton",
    type: "boolean",
    defaultValue: "false",
    desc: "为每条通知显示关闭按钮。",
  },
  {
    name: "offset",
    type: "string | number | { top?, right?, bottom?, left? }",
    defaultValue: "24px",
    desc: "桌面端通知距离视口边缘的偏移量，可传数字（px）、CSS 长度或分方向的坐标对象。",
  },
  {
    name: "mobileOffset",
    type: "string | number | { top?, right?, bottom?, left? }",
    defaultValue: "16px",
    desc: "屏幕宽度小于 600px 时使用的偏移量。",
  },
  {
    name: "swipeDirections",
    type: "Array<'top' | 'right' | 'bottom' | 'left'>",
    defaultValue: "根据 position 推导",
    desc: "允许滑动关闭的方向。例如 bottom-right 默认支持向下与向右。",
  },
  {
    name: "dir",
    type: '"rtl" | "ltr" | "auto"',
    defaultValue: "跟随文档方向",
    desc: "读取 documentElement 的 dir 属性或计算样式（SSR 下回退为 ltr）；RTL 下图标与按钮位置会自动镜像。",
  },
  {
    name: "hotkey",
    type: "string[]",
    defaultValue: '["altKey", "KeyT"]',
    desc: "展开通知列表并聚焦的快捷键，使用 KeyboardEvent 的 key / code 名称。",
  },
  {
    name: "invert",
    type: "boolean",
    defaultValue: "false",
    desc: "反转默认配色，例如在浅色界面里使用深色通知。",
  },
  {
    name: "gap",
    type: "number",
    defaultValue: "14",
    desc: "通知卡片之间的间距（px）。",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "4000",
    desc: "每条通知自动关闭前的停留时间（毫秒），可被单条 toast 的 duration 覆盖。",
  },
  {
    name: "toastOptions",
    type: "ToastOptions",
    defaultValue: "—",
    desc: "应用到所有通知的默认选项：className、classNames、style、unstyled、closeButton、closeButtonAriaLabel、duration、toasterId 等。",
  },
  {
    name: "icons",
    type: "ToastIcons",
    defaultValue: "—",
    desc: "替换默认图标：success、info、warning、error、loading、close。传 null 可隐藏对应图标。",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    desc: "附加到 Toaster 列表元素（ol）上的类名。",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "—",
    desc: "作用在 Toaster 容器上的内联样式，可配合 CSS 变量覆盖默认外观。",
  },
  {
    name: "containerAriaLabel",
    type: "string",
    defaultValue: '"Notifications"',
    desc: "通知区域的读屏标签前缀。",
  },
  {
    name: "customAriaLabel",
    type: "string",
    defaultValue: "—",
    desc: "完整覆盖通知区域的 aria-label，默认是「containerAriaLabel + 快捷键」。",
  },
];

export default function ToasterDoc() {
  const { config, update, reset } = useToasterConfig();

  return (
    <>
      <p>
        <code>&lt;Toaster /&gt;</code>{" "}
        负责渲染应用里所有通知，放在哪里都可以。下面的属性用来控制全局的停靠位置、主题、展开方式与偏移量；单条通知可以通过{" "}
        <code>toast()</code> 的选项覆盖同名配置。
      </p>

      <DocHeading id="basic" slug="toaster">
        基础用法
      </DocHeading>
      <CodeBlock code={BASIC_CODE} lang="tsx" filename="App.tsx" />
      <LiveDemo
        title="实时切换本站 Toaster"
        status={
          <>
            当前：<code>{config.position}</code>
          </>
        }
        actions={[
          {
            label: `richColors: ${config.richColors ? "开" : "关"}`,
            active: config.richColors,
            onClick: () => {
              const next = !config.richColors;
              update({ richColors: next });
              toast.success(next ? "已开启语义色" : "已关闭语义色");
            },
          },
          {
            label: `closeButton: ${config.closeButton ? "开" : "关"}`,
            active: config.closeButton,
            onClick: () => {
              const next = !config.closeButton;
              update({ closeButton: next });
              toast.info(next ? "已显示关闭按钮" : "已隐藏关闭按钮");
            },
          },
          {
            label: "恢复默认",
            tone: "ghost",
            onClick: () => {
              reset();
              toast("已恢复 Toaster 默认参数");
            },
          },
        ]}
      />

      <DocHeading id="expand" slug="toaster">
        展开与可见数量
      </DocHeading>
      <p>
        默认情况下，多条通知会堆叠成一副牌，鼠标悬停或键盘聚焦时展开。把 <code>expand</code> 设为{" "}
        <code>true</code> 可以默认展开，再用 <code>visibleToasts</code> 控制最多同时显示几条。
      </p>
      <CodeBlock code={EXPAND_CODE} lang="tsx" filename="toaster-expand.tsx" />
      <LiveDemo
        actions={[
          {
            label: `expand: ${config.expand ? "开" : "关"}`,
            active: config.expand,
            onClick: () => {
              const next = !config.expand;
              update({ expand: next });
              toast.info(next ? "已默认展开" : "已恢复堆叠模式");
            },
          },
          {
            label: "连发 3 条看看",
            tone: "primary",
            onClick: () => {
              toast.info("通知 1：已连接");
              window.setTimeout(() => toast.warning("通知 2：发现改动"), 100);
              window.setTimeout(() => toast.success("通知 3：同步完成"), 200);
            },
          },
        ]}
      />

      <DocHeading id="position" slug="toaster">
        停靠位置
      </DocHeading>
      <p>
        共有六个位置可选：<code>top-left</code>、<code>top-center</code>、<code>top-right</code>、
        <code>bottom-left</code>、<code>bottom-center</code>、<code>bottom-right</code>。
      </p>
      <CodeBlock code={POSITION_CODE} lang="tsx" filename="toaster-position.tsx" />
      <LiveDemo
        title="切换停靠位置"
        actions={(
          [
            "top-left",
            "top-center",
            "top-right",
            "bottom-left",
            "bottom-center",
            "bottom-right",
          ] as const
        ).map((pos) => ({
          label: pos,
          active: config.position === pos,
          onClick: () => {
            update({ position: pos });
            toast(`已切换到 ${pos}`);
          },
        }))}
      />

      <DocHeading id="multiple" slug="toaster">
        多个 Toaster
      </DocHeading>
      <p>
        如果页面需要清晰分区（例如全局通知与画布内提示分开），可以渲染多个 Toaster，用{" "}
        <code>id</code> 命名，再在调用 <code>toast()</code> 时通过 <code>toasterId</code>{" "}
        指定投递目标。
      </p>
      <CodeBlock code={MULTI_CODE} lang="tsx" filename="multi-toaster.tsx" />
      <Callout tone="tip" title="没有 id 的 Toaster">
        未设置 <code>id</code> 的 Toaster 会接收所有没有指定 <code>toasterId</code> 的通知；设置了{" "}
        <code>id</code> 的 Toaster 只接收投递给它的通知。
      </Callout>

      <DocHeading id="offset" slug="toaster">
        自定义偏移量
      </DocHeading>
      <p>
        桌面端默认距离视口边缘 <code>24px</code>，小屏（宽度小于 600px）默认 <code>16px</code>
        。可以通过 <code>offset</code> 与 <code>mobileOffset</code> 调整，支持数字、CSS
        长度或分方向对象。
      </p>
      <CodeBlock code={OFFSET_CODE} lang="tsx" filename="toaster-offset.tsx" />

      <DocHeading id="theme" slug="toaster">
        动态主题
      </DocHeading>
      <p>
        传入 <code>theme</code> 就能让通知跟随应用的明暗主题。配合 next-themes
        这类主题库时，把解析后的主题传进来即可：
      </p>
      <CodeBlock code={THEME_CODE} lang="tsx" filename="toaster-theme.tsx" />
      <p>
        如果希望 Toaster 自己监听系统主题，传 <code>theme="system"</code> 即可。
      </p>

      <DocHeading id="hotkey" slug="toaster">
        快捷键与无障碍
      </DocHeading>
      <p>
        默认按下 <Kbd>⌥</Kbd> / <Kbd>Alt</Kbd> + <Kbd>T</Kbd> 会展开通知列表并把焦点移入，按{" "}
        <Kbd>Esc</Kbd> 收起并把焦点归还给之前的元素。通知区域本身带有{" "}
        <code>aria-live=&quot;polite&quot;</code>，新的通知会被读屏温和播报。
      </p>
      <CodeBlock code={HOTKEY_CODE} lang="tsx" filename="toaster-hotkey.tsx" />

      <DocHeading id="api" slug="toaster">
        属性参考
      </DocHeading>
      <PropTable rows={TOASTER_PROPS} />
    </>
  );
}
