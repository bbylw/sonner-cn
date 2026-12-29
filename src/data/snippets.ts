import type { CodeLang } from "../components/CodeBlock";

export interface Snippet {
  id: string;
  label: string;
  title: string;
  description: string;
  filename: string;
  lang: CodeLang;
  code: string;
}

export const SHOWCASE_SNIPPETS: Snippet[] = [
  {
    id: "basic",
    label: "基础用法",
    title: "挂上 Toaster，随处调用 toast()",
    description:
      "把 <Toaster /> 放进应用任意位置（服务端组件也可以），之后在事件处理、请求回调里直接调用 toast()。",
    filename: "App.tsx",
    lang: "tsx",
    code: `import { Toaster, toast } from "sonner";

export default function App() {
  return (
    <>
      <Toaster position="bottom-right" richColors />
      <button
        onClick={() =>
          toast.success("文章已发布", {
            description: "3 个文件已提交到 main 分支。",
          })
        }
      >
        发布文章
      </button>
    </>
  );
}`,
  },
  {
    id: "promise",
    label: "Promise 状态",
    title: "一条通知，走完整个请求",
    description:
      "toast.promise 会先展示加载态，Promise 落定后自动切换成成功或失败，不用手动管理 id。",
    filename: "publish.ts",
    lang: "tsx",
    code: `import { toast } from "sonner";

async function savePost() {
  const response = await fetch("/api/posts", { method: "POST" });
  if (!response.ok) throw new Error("服务暂时不可用");
  return response.json();
}

toast.promise(savePost(), {
  loading: "正在保存文章…",
  success: (post) => \`已发布《\${post.title}》\`,
  error: (error) => \`保存失败：\${error.message}\`,
  finally: () => console.log("请求结束"),
});`,
  },
  {
    id: "styling",
    label: "自定义样式",
    title: "改几处细节，或者完全接管",
    description:
      "小改动用 toastOptions 与 classNames；想要彻底自定义，用 toast.custom 渲染自己的 JSX，Sonner 只负责生命周期与动画。",
    filename: "toast-style.tsx",
    lang: "tsx",
    code: `<Toaster
  toastOptions={{
    style: { borderRadius: 14, background: "#fffaf2" },
    classNames: {
      toast: "my-toast",
      title: "my-toast__title",
      description: "my-toast__desc",
      actionButton: "my-toast__action",
    },
  }}
/>

// 也可以直接覆盖 CSS 变量：
// --border-radius: 14px;
// --normal-bg: #fffaf2;
// --normal-border: rgba(23, 19, 15, 0.14);`,
  },
  {
    id: "multi",
    label: "多 Toaster",
    title: "把通知送到指定区域",
    description: "一个页面可以渲染多个 Toaster，用 id 区分，再通过 toasterId 精确投递到某一个。",
    filename: "multi-toaster.tsx",
    lang: "tsx",
    code: `<Toaster id="global" position="top-right" />
<Toaster id="canvas" position="bottom-left" />

toast("全局通知", { toasterId: "global" });
toast.success("画布已保存", {
  toasterId: "canvas",
  description: "这个提示只会出现在左下角。",
});`,
  },
];
