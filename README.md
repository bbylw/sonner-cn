# Sonner 中文网

面向中文开发者的 [Sonner](https://github.com/emilkowalski/sonner) 文档与示例站。Sonner 是一个有主见的 React Toast 组件：默认就好看，支持堆叠、滑动关闭、Promise 状态、键盘操作与完全 headless 定制。

本站是**非官方中文社区站点**，内容对照 Sonner **2.0.8** 的源码与官方文档译写整理，组件本身遵循 MIT 许可。

## 特色

- **会呼吸的首页**：实时调用真实的 `sonner` Toast，按钮点下去就是线上效果
- **实时调参台**：位置、主题、语义色、停留时间、间距、偏移量……每改一项，页面里的 Toaster 立刻跟着变，并实时生成对应的 `<Toaster />` JSX
- **完整中文文档**：快速开始、`toast()`、`<Toaster />`、样式与主题、其他用法五篇，含属性表、代码示例与无障碍说明
- **深浅色主题**：站点与 Toast 主题联动，偏好保存在本地
- **响应式**：桌面、平板与手机都有单独的排版

## 技术栈

| 工具                                                                          | 版本                                                  |
| ----------------------------------------------------------------------------- | ----------------------------------------------------- |
| [Vite+](https://viteplus.dev/)（`vp`：Vite、Rolldown、Oxlint、Oxfmt、Vitest） | 1.12.0                                                |
| pnpm                                                                          | 12.31.0                                               |
| React                                                                         | 19.3.1                                                |
| TypeScript                                                                    | 7.1.2                                                 |
| Sonner                                                                        | 2.0.8                                                 |
| 字体                                                                          | Inter Variable、JetBrains Mono Variable（Fontsource） |

## 本地开发

需要 Node.js `>= 26`（Vite+ 要求 `^22.18 || ^24.11 || >=26`）与 pnpm。

```sh
pnpm install
pnpm dev        # 启动开发服务器
pnpm check      # 格式 + Lint + 类型检查（vp check）
pnpm build      # 类型检查并构建到 dist/
pnpm preview    # 预览生产构建
```

## 目录结构

```
src/
├── App.tsx                 # 路由、主题、全局 Toaster 与调参台状态
├── main.tsx                # 入口，引入字体与样式
├── components/             # 顶栏、页脚、代码块、图标、文档小组件
├── data/snippets.ts        # 首页代码示例
├── lib/                    # 哈希路由、主题、Toaster 配置上下文、浮现动画
├── pages/
│   ├── Home.tsx            # 首页（Hero / 特性 / 调参台 / 代码 / 文档入口）
│   ├── Docs.tsx            # 文档布局
│   └── docs/*.tsx          # 五篇文档正文
└── styles/                 # 设计变量、首页、文档与 Toast 皮肤
```

路由使用哈希（`#/`、`#/docs/toast` 等），构建产物为纯静态文件，`base` 为相对路径，可直接部署到任意子路径（如 GitHub Pages 项目站点）。

## 部署

线上地址：<https://w404.nyc.mn/sonner-cn/>（GitHub Pages 项目站点，`bbylw.github.io/sonner-cn/` 会重定向到这里）

仓库内置 GitHub Actions 工作流 `.github/workflows/deploy.yml`：推送到 `main` 后自动执行 `pnpm check`、`pnpm build` 并发布到 GitHub Pages，仓库的 Pages Source 已设为 **GitHub Actions**，无需手动构建。

## 说明

- 组件版权归 [Emil Kowalski](https://emilkowal.ski/) 所有，遵循 MIT 许可
- 文档内容基于官方文档与 2.0.8 源码整理，若与最新版本有出入，以[官方文档](https://sonner.emilkowal.ski/)与源码为准
- 站点自身同样以 MIT 许可开源
