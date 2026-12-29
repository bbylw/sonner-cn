https://github.com/vallezw/sonner/assets/50796600/59b95cb7-9068-4f3e-8469-0b35d9de5cf0

[Sonner](https://sonner.emilkowal.ski/) 是一个有主见的 React toast 组件。想了解它为什么这样设计、又是如何实现的，可以看[这篇文章](https://emilkowal.ski/ui/building-a-toast-component)。

## 用法

在项目里安装：

```bash
npm install sonner
```

也可以使用 [`/ask-sonner` skill](https://aiforui.dev/skills/ask-sonner) 替你完成这些步骤，并帮你解答其他与 Sonner 相关的问题。

```bash
npx skills add https://github.com/emilkowalski/skills --skill ask-sonner
```

把 `<Toaster />` 添加到应用里，所有 toast 都会在这里渲染。之后你就可以在应用的任何地方调用 `toast()`。

```jsx
import { Toaster, toast } from "sonner";

// ...

function App() {
  return (
    <div>
      <Toaster />
      <button onClick={() => toast("My first toast")}>Give me a toast</button>
    </div>
  );
}
```

## 文档

完整的 API 参考见[文档](https://sonner.emilkowal.ski/getting-started)。
