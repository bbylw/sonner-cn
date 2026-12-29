import { toast } from "sonner";
import { CodeBlock } from "../../components/CodeBlock";
import { Callout, DocHeading, LiveDemo, PropTable, type PropRow } from "../../components/DocBits";

const BASIC_CODE = `import { toast } from "sonner";

// 只传一个字符串：它会成为标题
toast("已保存到草稿箱");

// 第二个参数是可选项，会覆盖 <Toaster /> 上的同名配置
toast("文章已发布", {
  description: "3 个文件已提交到 main 分支。",
});`;

const TYPES_CODE = `toast.success("文章已发布");
toast.error("发布失败");
toast.warning("封面图超过 2 MB");
toast.info("有新版本可用");
toast.loading("正在上传封面…");`;

const ACTION_CODE = `toast("已删除「草稿 03」", {
  description: "删除操作可以撤销。",
  action: {
    label: "撤销",
    onClick: () => restoreDraft(),
  },
  cancel: {
    label: "不用了",
    onClick: () => console.log("取消"),
  },
});`;

const ACTION_JSX_CODE = `toast("需要更复杂的操作？", {
  action: <button onClick={openSettings}>打开设置</button>,
});`;

const PROMISE_CODE = `toast.promise(savePost(), {
  loading: "正在保存文章…",
  success: (post) => \`已发布《\${post.title}》\`,
  error: (error) => \`保存失败：\${error.message}\`,
  finally: () => console.log("请求结束"),
});`;

const PROMISE_OBJECT_CODE = `toast.promise(fetchPost(), {
  loading: "正在加载文章…",
  success: (post) => ({
    message: \`已加载《\${post.title}》\`,
    description: "内容已同步到本地缓存。",
    action: { label: "查看", onClick: () => openPost(post) },
  }),
  error: "加载失败，请稍后重试",
});`;

const CUSTOM_CODE = `toast.custom((id) => (
  <div className="my-toast">
    <strong>自定义通知</strong>
    <button onClick={() => toast.dismiss(id)}>知道了</button>
  </div>
), {
  duration: 6000,
});`;

const TOAST_PROPS: PropRow[] = [
  {
    name: "description",
    type: "ReactNode | (() => ReactNode)",
    defaultValue: "—",
    desc: "标题下方的补充说明，可以是字符串、JSX 或返回 JSX 的函数。",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "—",
    desc: "标题前的自定义图标。传 null 可以去掉默认图标。",
  },
  {
    name: "action",
    type: "ReactNode | { label, onClick, actionButtonStyle? }",
    defaultValue: "—",
    desc: "主操作按钮。点击后通知关闭并执行回调；在 onClick 里调用 event.preventDefault() 可以保持通知不关闭。",
  },
  {
    name: "cancel",
    type: "ReactNode | { label, onClick }",
    defaultValue: "—",
    desc: "次要按钮。点击后关闭通知并执行回调。",
  },
  {
    name: "actionButtonStyle",
    type: "CSSProperties",
    defaultValue: "{}",
    desc: "单独覆盖主操作按钮的内联样式。",
  },
  {
    name: "cancelButtonStyle",
    type: "CSSProperties",
    defaultValue: "{}",
    desc: "单独覆盖取消按钮的内联样式。",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "4000",
    desc: "自动关闭前停留的毫秒数。设为 Infinity 让通知常驻。",
  },
  {
    name: "id",
    type: "string | number",
    defaultValue: "—",
    desc: "指定通知的 id。用相同 id 再次调用可以更新已有通知。",
  },
  {
    name: "position",
    type: "Position",
    defaultValue: "跟随 Toaster",
    desc: "仅这条通知使用的停靠位置，覆盖 Toaster 的 position（默认为 bottom-right）。",
  },
  {
    name: "richColors",
    type: "boolean",
    defaultValue: "跟随 Toaster",
    desc: "让这一条通知使用语义配色（成功绿、错误红等），未传时继承 Toaster。",
  },
  {
    name: "closeButton",
    type: "boolean",
    defaultValue: "跟随 Toaster",
    desc: "为这一条通知显示关闭按钮，未传时继承 Toaster。",
  },
  {
    name: "dismissible",
    type: "boolean",
    defaultValue: "true",
    desc: "设为 false 后，这条通知不能被滑动、点击关闭按钮或 Esc 关闭。",
  },
  {
    name: "invert",
    type: "boolean",
    defaultValue: "跟随 Toaster",
    desc: "反转配色，在浅色站点里得到深色通知，反之亦然。",
  },
  {
    name: "unstyled",
    type: "boolean",
    defaultValue: "false",
    desc: "去掉默认样式，只保留结构与动画，由你自己的 class 接管外观。",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    desc: "附加到这条通知根元素的类名。",
  },
  {
    name: "classNames",
    type: "ToastClassnames",
    defaultValue: "—",
    desc: "按内部元素分别指定类名：toast、title、description、content、icon、loader、actionButton、cancelButton、closeButton 等。",
  },
  {
    name: "descriptionClassName",
    type: "string",
    defaultValue: "—",
    desc: "只作用于描述文本的类名。",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "—",
    desc: "直接作用在这条通知根元素上的内联样式。",
  },
  {
    name: "testId",
    type: "string",
    defaultValue: "—",
    desc: "设置 data-testid，方便端到端测试定位。",
  },
  {
    name: "toasterId",
    type: "string",
    defaultValue: "—",
    desc: '指定由哪一个 <Toaster id="..." /> 渲染这条通知。',
  },
  {
    name: "onDismiss",
    type: "(toast: ToastT) => void",
    defaultValue: "—",
    desc: "用户点击关闭按钮、滑动关闭或调用 toast.dismiss() 时触发。",
  },
  {
    name: "onAutoClose",
    type: "(toast: ToastT) => void",
    defaultValue: "—",
    desc: "通知到达 duration 自动消失时触发。",
  },
];

export default function ToastDoc() {
  return (
    <>
      <p>
        用 <code>toast()</code>{" "}
        渲染一条通知。它可以在任何地方调用——事件处理、请求回调、工具函数，甚至 React
        组件之外。每次调用都会返回这条通知的 <code>id</code>，之后可以用它更新或关闭通知。
      </p>

      <DocHeading id="render" slug="toast">
        渲染一条通知
      </DocHeading>
      <p>
        只传字符串时，它会成为通知的标题；传入第二个参数可以添加描述并覆盖{" "}
        <code>&lt;Toaster /&gt;</code> 上的同名配置。
      </p>
      <CodeBlock code={BASIC_CODE} lang="tsx" filename="toast-basic.ts" />
      <LiveDemo
        actions={[
          {
            label: "普通通知",
            onClick: () => toast("已保存到草稿箱"),
          },
          {
            label: "带描述",
            tone: "primary",
            onClick: () =>
              toast("文章已发布", {
                description: "3 个文件已提交到 main 分支。",
              }),
          },
        ]}
      />

      <DocHeading id="types" slug="toast">
        语义类型
      </DocHeading>
      <p>
        <code>toast</code> 上挂着一组快捷方法，它们会为通知加上对应的图标与语义：
      </p>
      <CodeBlock code={TYPES_CODE} lang="tsx" filename="toast-types.ts" />
      <LiveDemo
        actions={[
          { label: "success", tone: "ok", onClick: () => toast.success("文章已发布") },
          { label: "error", tone: "bad", onClick: () => toast.error("发布失败") },
          { label: "warning", tone: "warn", onClick: () => toast.warning("封面图超过 2 MB") },
          { label: "info", tone: "info", onClick: () => toast.info("有新版本可用") },
          {
            label: "loading",
            onClick: () => {
              const id = toast.loading("正在上传封面…");
              window.setTimeout(() => toast.success("封面上传完成", { id }), 1600);
            },
          },
        ]}
      />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">方法</th>
              <th scope="col">说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>toast(message, options?)</code>
              </td>
              <td>
                普通通知，返回通知 id。等同于 <code>toast.message()</code>。
              </td>
            </tr>
            <tr>
              <td>
                <code>toast.success()</code>
              </td>
              <td>成功通知，默认显示对勾图标。</td>
            </tr>
            <tr>
              <td>
                <code>toast.error()</code>
              </td>
              <td>错误通知，默认显示错误图标。</td>
            </tr>
            <tr>
              <td>
                <code>toast.warning()</code>
              </td>
              <td>警告通知，默认显示感叹号图标。</td>
            </tr>
            <tr>
              <td>
                <code>toast.info()</code>
              </td>
              <td>信息通知，默认显示信息图标。</td>
            </tr>
            <tr>
              <td>
                <code>toast.loading()</code>
              </td>
              <td>加载通知，显示旋转图标，不会自动关闭（直到你更新或手动关闭）。</td>
            </tr>
            <tr>
              <td>
                <code>toast.promise()</code>
              </td>
              <td>传入 Promise，自动在加载、成功、失败之间切换。</td>
            </tr>
            <tr>
              <td>
                <code>toast.custom()</code>
              </td>
              <td>用完全自定义的 JSX 渲染通知，保留生命周期与动画。</td>
            </tr>
            <tr>
              <td>
                <code>toast.dismiss(id?)</code>
              </td>
              <td>关闭指定通知；不传 id 时关闭全部通知。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocHeading id="action" slug="toast">
        操作与取消
      </DocHeading>
      <p>
        传入 <code>action</code> 会渲染一个主按钮，<code>cancel</code>{" "}
        渲染次要按钮。点击后通知会关闭并执行 <code>onClick</code>
        。如果想让通知保持打开（例如表单校验失败），在 <code>onClick</code> 里调用{" "}
        <code>event.preventDefault()</code>。
      </p>
      <CodeBlock code={ACTION_CODE} lang="tsx" filename="toast-action.tsx" />
      <LiveDemo
        actions={[
          {
            label: "操作 + 取消",
            onClick: () =>
              toast("已删除「草稿 03」", {
                description: "删除操作可以撤销。",
                action: {
                  label: "撤销",
                  onClick: () => toast.success("已恢复「草稿 03」"),
                },
                cancel: {
                  label: "不用了",
                  onClick: () => {},
                },
              }),
          },
          {
            label: "preventDefault 保持打开",
            tone: "info",
            onClick: () =>
              toast("点击按钮不会自动关闭", {
                description: "在 onClick 里调用 event.preventDefault() 即可。",
                action: {
                  label: "校验一下",
                  onClick: (event) => {
                    event.preventDefault();
                    toast.info("通知仍然保持打开");
                  },
                },
              }),
          },
        ]}
      />
      <p>也可以直接传 JSX，完全接管按钮的样式与行为：</p>
      <CodeBlock code={ACTION_JSX_CODE} lang="tsx" filename="toast-action-jsx.tsx" />

      <DocHeading id="promise" slug="toast">
        Promise 通知
      </DocHeading>
      <p>
        <code>toast.promise()</code> 会先展示加载态，Promise
        落定后自动切换成成功或失败。成功、失败与描述都可以写成函数，拿到 Promise 的结果或错误。
      </p>
      <CodeBlock code={PROMISE_CODE} lang="tsx" filename="toast-promise.ts" />
      <LiveDemo
        actions={[
          {
            label: "模拟成功",
            tone: "ok",
            onClick: () => {
              const task = new Promise<{ title: string }>((resolve) =>
                window.setTimeout(() => resolve({ title: "长信" }), 1500),
              );
              toast.promise(task, {
                loading: "正在保存文章…",
                success: (post) => `已发布《${post.title}》`,
                error: "保存失败",
              });
            },
          },
          {
            label: "模拟失败",
            tone: "bad",
            onClick: () => {
              const task = new Promise<void>((_, reject) =>
                window.setTimeout(() => reject(new Error("网络超时")), 1500),
              );
              toast.promise(task, {
                loading: "正在保存文章…",
                success: "已发布",
                error: (err: Error) => `保存失败：${err.message}`,
              });
            },
          },
        ]}
      />
      <p>
        需要更完整的通知内容时，让 <code>success</code> / <code>error</code> 返回一个包含{" "}
        <code>message</code> 与其它通知选项的对象：
      </p>
      <CodeBlock code={PROMISE_OBJECT_CODE} lang="tsx" filename="toast-promise-object.ts" />
      <Callout tone="info" title="还可以用 finally">
        <code>PromiseData</code> 支持 <code>finally</code> 回调，适合在请求结束后收尾；
        <code>toast.promise()</code> 返回的对象上还有 <code>unwrap()</code>，可以拿到原始 Promise
        的结果。
      </Callout>

      <DocHeading id="custom" slug="toast">
        自定义与 Headless
      </DocHeading>
      <p>
        <code>toast.custom()</code> 接收一个返回 JSX 的函数，参数是这条通知的
        id。它不会套用默认外观，但保留堆叠、滑动、自动关闭等全部行为，适合配合 Tailwind
        或自己的设计系统使用。
      </p>
      <CodeBlock code={CUSTOM_CODE} lang="tsx" filename="toast-custom.tsx" />
      <LiveDemo
        actions={[
          {
            label: "触发自定义 JSX",
            tone: "primary",
            onClick: () =>
              toast.custom(
                (id) => (
                  <div className="demo-custom">
                    <span className="demo-custom__spark">✦</span>
                    <div className="demo-custom__text">
                      <strong>自定义 Toast</strong>
                      <small>完全由你的 JSX 控制，Sonner 只负责生命周期。</small>
                    </div>
                    <button
                      type="button"
                      className="demo-custom__btn"
                      onClick={() => toast.dismiss(id)}
                    >
                      收起
                    </button>
                  </div>
                ),
                { duration: 6000 },
              ),
          },
        ]}
      />
      <p>
        更多样式定制方式见 <a href="#/docs/styling">样式与主题</a>。
      </p>

      <DocHeading id="api" slug="toast">
        选项参考
      </DocHeading>
      <p>
        以下选项都可以作为 <code>toast()</code>、<code>toast.success()</code>{" "}
        等方法的第二个参数传入：
      </p>
      <PropTable rows={TOAST_PROPS} />
    </>
  );
}
