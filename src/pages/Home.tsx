import { useEffect, useMemo, useRef, useState } from "react";
import { toast, useSonner } from "sonner";
import { CodeBlock } from "../components/CodeBlock";
import { CopyButton } from "../components/CopyButton";
import { Icon, type IconName } from "../components/Icons";
import { InstallBar } from "../components/InstallBar";
import { SHOWCASE_SNIPPETS } from "../data/snippets";
import { tokenize } from "../lib/highlight";
import { DOC_PAGES, POSITIONS, SONNER_GZIP_SIZE, SONNER_VERSION, type Position } from "../lib/site";
import { formatToasterJsx, isDefaultToasterConfig, useToasterConfig } from "../lib/toaster-config";
import { useReveal } from "../lib/use-reveal";

interface HomeProps {
  onSection: (id: string) => void;
}

const TICKER_ITEMS = [
  "默认就好看",
  "6 个停靠位置",
  "Promise 自动流转",
  "滑动关闭",
  "⌥ + T 键盘展开",
  "Headless 无样式",
  "多 Toaster",
  "深浅色主题",
  "移动端适配",
  "零运行时依赖",
];

type StageStatus = "draft" | "publishing" | "published" | "saved" | "deleted";

const STAGE_STATUS_META: Record<StageStatus, { kicker: string; badge: string; chip: string }> = {
  draft: { kicker: "发布中心 · 草稿", badge: "实时", chip: "3 分钟前" },
  publishing: { kicker: "发布中心 · 发布中", badge: "同步中", chip: "正在提交…" },
  published: { kicker: "发布中心 · 已上线", badge: "已发布", chip: "刚刚发布" },
  saved: { kicker: "发布中心 · 草稿", badge: "已保存", chip: "刚刚保存" },
  deleted: { kicker: "发布中心 · 回收站", badge: "已删除", chip: "30 天内可恢复" },
};

function Hero({ onSection }: HomeProps) {
  const [stageStatus, setStageStatus] = useState<StageStatus>("draft");
  const statusTimer = useRef<number | null>(null);
  const statusMeta = STAGE_STATUS_META[stageStatus];

  useEffect(
    () => () => {
      if (statusTimer.current) window.clearTimeout(statusTimer.current);
    },
    [],
  );

  const saveDraft = () => {
    setStageStatus("saved");
    toast.success("草稿已保存", {
      description: "改动写进了当前分支，随时可以继续。",
    });
  };

  const publishPost = () => {
    if (stageStatus === "publishing") return;
    setStageStatus("publishing");
    const task = new Promise<{ files: number }>((resolve) => {
      statusTimer.current = window.setTimeout(() => {
        setStageStatus("published");
        resolve({ files: 3 });
      }, 2000);
    });
    toast.promise(task, {
      loading: "正在发布文章…",
      success: (data) => `已发布，更新了 ${data.files} 个文件`,
      error: "发布失败，请稍后重试",
    });
  };

  const deleteDraft = () => {
    setStageStatus("deleted");
    toast.error("草稿已删除", {
      description: "别担心，30 天内还能从回收站找回。",
      action: {
        label: "撤销",
        onClick: () => {
          setStageStatus("draft");
          toast.success("已恢复草稿");
        },
      },
    });
  };

  return (
    <section className="hero">
      <div className="hero__deco" aria-hidden="true">
        <span className="hero__blob hero__blob--a" />
        <span className="hero__blob hero__blob--b" />
        <span className="hero__outline">TOAST</span>
      </div>

      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__badge">
            <span className="pulse-dot" aria-hidden="true" />
            Sonner {SONNER_VERSION} 已发布 · 支持 React 19
          </p>
          <h1 className="hero__title">
            轻轻一弹，
            <br />
            <em>消息</em>抵达。
          </h1>
          <p className="hero__lede">
            Sonner 是一个有主见的 React Toast 组件：默认就好看，堆叠、手势、Promise
            状态与无障碍都替你想到。这里有完整的文档和一座实时调参台，几分钟就能把它放进你的产品。
          </p>

          <div className="hero__cta">
            <a className="btn btn--primary" href="#/docs/getting-started">
              快速开始
            </a>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => onSection("playground")}
            >
              <Icon name="play" size={15} />
              打开调参台
            </button>
          </div>

          <InstallBar variant="pill" />

          <dl className="hero__stats">
            <div>
              <dt>最新版本</dt>
              <dd>{SONNER_VERSION}</dd>
            </div>
            <div>
              <dt>运行时依赖</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>体积（gzip）</dt>
              <dd>{SONNER_GZIP_SIZE}</dd>
            </div>
            <div>
              <dt>开源许可</dt>
              <dd>MIT</dd>
            </div>
          </dl>
        </div>

        <div className="hero__stage">
          <div className={`stage-card stage-card--${stageStatus}`}>
            <div className="stage-card__bar">
              <span className="stage-card__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="stage-card__file">content/posts/letters.md</span>
              <span className={`stage-card__live stage-card__live--${stageStatus}`}>
                <i aria-hidden="true" />
                {statusMeta.badge}
              </span>
            </div>
            <div className="stage-card__body">
              <p className="stage-card__kicker">{statusMeta.kicker}</p>
              <h3 className="stage-card__title">在代码里，写一封长信</h3>
              <div className="stage-card__lines" aria-hidden="true">
                <span style={{ width: "94%" }} />
                <span style={{ width: "78%" }} />
                <span style={{ width: "86%" }} />
              </div>
              <div className="stage-card__meta">
                <span className="chip">Markdown</span>
                <span className="chip">林一</span>
                <span className={`chip chip--muted chip--${stageStatus}`}>{statusMeta.chip}</span>
              </div>
              <div className="stage-card__actions">
                <button
                  type="button"
                  className="mini-btn mini-btn--primary"
                  onClick={publishPost}
                  disabled={stageStatus === "publishing"}
                >
                  <Icon
                    name={stageStatus === "publishing" ? "loader" : "zap"}
                    size={14}
                    className={stageStatus === "publishing" ? "spin" : undefined}
                  />
                  {stageStatus === "publishing" ? "发布中…" : "发布文章"}
                </button>
                <button type="button" className="mini-btn" onClick={saveDraft}>
                  保存草稿
                </button>
                <button type="button" className="mini-btn mini-btn--danger" onClick={deleteDraft}>
                  删除
                </button>
              </div>
            </div>
            <div className="stage-card__foot">
              <Icon name="info" size={14} />
              点上面的按钮，触发的都是真实的 Sonner Toast
            </div>
          </div>

          <span className="sticker sticker--a">默认就好看 ✦</span>
          <span className="sticker sticker--b">可滑动关闭 ↔</span>
          <span className="sticker sticker--c">
            <kbd>⌥</kbd>
            <kbd>T</kbd> 展开
          </span>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {items.map((item, index) => (
          <span className="ticker__item" key={`${item}-${index}`}>
            {item}
            <span className="ticker__star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const FEATURES: {
  id: string;
  no: string;
  icon: IconName;
  title: string;
  body: string;
  span: string;
}[] = [
  {
    id: "polished",
    no: "01",
    icon: "spark",
    title: "默认即成品",
    body: "不用写一行 CSS，圆角、阴影、图标、入场动效与深浅色都已就绪。放进应用，它看起来就像你亲手设计过。",
    span: "span-5",
  },
  {
    id: "stack",
    no: "02",
    icon: "layers",
    title: "会叠罗汉的通知",
    body: "多条消息自动堆叠成一副牌，悬停或聚焦时展开，最多同时显示几条由你决定。",
    span: "span-4",
  },
  {
    id: "promise",
    no: "03",
    icon: "clock",
    title: "Promise 有始有终",
    body: "toast.promise 自动从加载态切到成功或失败，还能把结果直接写进文案。",
    span: "span-3",
  },
  {
    id: "gesture",
    no: "04",
    icon: "swipe",
    title: "顺手的手势与键盘",
    body: "朝任意方向滑动关闭；⌥ / Alt + T 展开并聚焦通知列表，Esc 收起，焦点自动归还。",
    span: "span-3",
  },
  {
    id: "style",
    no: "05",
    icon: "palette",
    title: "想怎么改就怎么改",
    body: "toastOptions、classNames、CSS 变量随你覆盖；也可以完全 headless，用自己的 JSX 渲染每一条通知。",
    span: "span-4",
  },
  {
    id: "a11y",
    no: "06",
    icon: "accessibility",
    title: "无障碍是默认项",
    body: "aria-live 区域、语义化列表、可自定义的读屏标签与关闭按钮，让键盘和读屏用户同样顺畅。",
    span: "span-5",
  },
];

function FeatureVisual({ id }: { id: string }) {
  if (id === "polished") {
    return (
      <div className="fv fv--toast" aria-hidden="true">
        <div className="fv-toast">
          <span className="fv-toast__icon">
            <Icon name="check" size={15} />
          </span>
          <div>
            <strong>文章已发布</strong>
            <small>3 个文件已提交到 main 分支。</small>
          </div>
          <span className="fv-toast__x">×</span>
        </div>
        <div className="fv-toast fv-toast--ghost fv-toast--g2" />
        <div className="fv-toast fv-toast--ghost fv-toast--g3" />
      </div>
    );
  }
  if (id === "stack") {
    return (
      <div className="fv fv--stack" aria-hidden="true">
        <span className="fv-stack__card fv-stack__card--back" />
        <span className="fv-stack__card fv-stack__card--mid" />
        <span className="fv-stack__card fv-stack__card--front">
          <Icon name="layers" size={15} />
          悬停展开全部
        </span>
      </div>
    );
  }
  if (id === "promise") {
    return (
      <div className="fv fv--promise" aria-hidden="true">
        <span className="fv-pill">
          <Icon name="loader" size={14} className="spin" />
          加载中
        </span>
        <Icon name="arrow-right" size={15} />
        <span className="fv-pill fv-pill--ok">
          <Icon name="check" size={14} />
          已完成
        </span>
      </div>
    );
  }
  if (id === "gesture") {
    return (
      <div className="fv fv--gesture" aria-hidden="true">
        <span className="fv-key">
          <kbd>⌥</kbd>
          <kbd>T</kbd>
        </span>
        <span className="fv-swipe">
          <i />
        </span>
      </div>
    );
  }
  if (id === "style") {
    return (
      <div className="fv fv--style" aria-hidden="true">
        <code>toastOptions</code>
        <code>classNames</code>
        <code>--border-radius</code>
        <code>toast.custom()</code>
      </div>
    );
  }
  return (
    <div className="fv fv--a11y" aria-hidden="true">
      <code>aria-live="polite"</code>
      <code>role="status"</code>
      <span className="fv-pill fv-pill--ok">
        <Icon name="accessibility" size={14} />
        键盘可达
      </span>
    </div>
  );
}

function Features() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">01 / 为什么是 Sonner</p>
          <h2 className="section-title">
            一条通知的体面，
            <br />
            藏在每个细节里。
          </h2>
          <p className="section-lede">
            它不只是把一段文字弹出来。从叠放次序、退出方向到读屏播报，Sonner
            把那些你原本要自己处理的琐碎，做成了开箱即用的默认值。
          </p>
        </div>

        <div className="bento">
          {FEATURES.map((feature) => (
            <article className={`feature-card ${feature.span}`} key={feature.id} data-reveal>
              <div className="feature-card__top">
                <span className="feature-card__icon">
                  <Icon name={feature.icon} size={19} />
                </span>
                <span className="feature-card__no">{feature.no}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
              <FeatureVisual id={feature.id} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="toggle">
      <span className="toggle__text">
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="toggle__track" aria-hidden="true">
        <span className="toggle__thumb" />
      </span>
    </label>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  const percent = ((value - min) / (max - min)) * 100;
  return (
    <label className="slider">
      <span className="slider__head">
        <strong>{label}</strong>
        <output>{display}</output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--progress": `${percent}%` } as React.CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function Playground() {
  const { config, update, reset } = useToasterConfig();
  const { toasts } = useSonner();
  const burstTimers = useRef<number[]>([]);
  const activeCount = toasts.length;
  const isDefault = isDefaultToasterConfig(config);
  const currentPosLabel =
    POSITIONS.find((item) => item.value === config.position)?.label ?? config.position;

  useEffect(
    () => () => {
      burstTimers.current.forEach((id) => window.clearTimeout(id));
      burstTimers.current = [];
    },
    [],
  );

  const firePlain = () => {
    toast("已保存到草稿箱", { description: "一条最普通的通知。" });
  };
  const fireSuccess = () => {
    toast.success("文章已发布", { description: "3 个文件已提交到 main 分支。" });
  };
  const fireError = () => {
    toast.error("发布失败", {
      description: "网络连接中断，请稍后重试。",
      action: {
        label: "重试",
        onClick: () => {
          toast.success("重试成功");
        },
      },
    });
  };
  const fireWarning = () => {
    toast.warning("封面图超过 2 MB", { description: "建议压缩后再上传，页面会更快。" });
  };
  const fireInfo = () => {
    toast.info("有新版本可用", {
      description: `Sonner ${SONNER_VERSION} 已发布，刷新即可更新。`,
    });
  };
  const fireLoading = () => {
    const id = toast.loading("正在上传封面…");
    window.setTimeout(() => {
      toast.success("封面上传完成", { id });
    }, 1600);
  };
  const firePromise = () => {
    const task = new Promise<{ commits: number }>((resolve) => {
      window.setTimeout(() => resolve({ commits: 3 }), 2200);
    });
    toast.promise(task, {
      loading: "正在同步到 GitHub…",
      success: (data) => `同步完成，已提交 ${data.commits} 个文件`,
      error: "同步失败，请稍后再试",
    });
  };
  const fireAction = () => {
    toast("已删除「草稿 03」", {
      description: "删除操作可以撤销。",
      action: {
        label: "撤销",
        onClick: () => {
          toast.success("已恢复「草稿 03」");
        },
      },
    });
  };
  const fireCustom = () => {
    toast.custom(
      (id) => (
        <div className="demo-custom">
          <span className="demo-custom__spark">✦</span>
          <div className="demo-custom__text">
            <strong>自定义 Toast</strong>
            <small>完全由你的 JSX 控制，Sonner 只负责生命周期。</small>
          </div>
          <button type="button" className="demo-custom__btn" onClick={() => toast.dismiss(id)}>
            收起
          </button>
        </div>
      ),
      { duration: 6000 },
    );
  };
  const fireBurst = () => {
    const messages = [
      () => toast.info("第 1/3 条：已建立连接", { description: "试试把鼠标悬停在堆叠上。" }),
      () => toast.warning("第 2/3 条：检测到 2 处改动", { description: "按 Alt/⌥ + T 也可展开。" }),
      () => toast.success("第 3/3 条：同步完成", { description: "可调整 visibleToasts 与 gap。" }),
    ];
    messages.forEach((run, index) => {
      const timerId = window.setTimeout(run, index * 140);
      burstTimers.current.push(timerId);
    });
  };

  const triggers: { label: string; icon: IconName; run: () => void; tone?: string }[] = [
    { label: "普通消息", icon: "info", run: firePlain },
    { label: "成功", icon: "check-circle", run: fireSuccess, tone: "ok" },
    { label: "错误", icon: "x-circle", run: fireError, tone: "bad" },
    { label: "警告", icon: "alert", run: fireWarning, tone: "warn" },
    { label: "信息", icon: "info", run: fireInfo, tone: "info" },
    { label: "加载中", icon: "loader", run: fireLoading },
    { label: "Promise", icon: "clock", run: firePromise },
    { label: "带操作按钮", icon: "undo", run: fireAction },
    { label: "自定义 JSX", icon: "code", run: fireCustom },
  ];

  const jsxPreview = useMemo(() => formatToasterJsx(config), [config]);
  const jsxTokens = useMemo(() => tokenize(jsxPreview, "tsx"), [jsxPreview]);

  return (
    <section className="section section--console" id="playground">
      <div className="wrap">
        <div className="section-head section-head--light" data-reveal>
          <p className="eyebrow">02 / 实时调参台</p>
          <h2 className="section-title">
            调一调，
            <br />
            看它怎么变。
          </h2>
          <p className="section-lede">
            左边的每一项都会直接传给 <code>&lt;Toaster /&gt;</code>
            。改位置、换主题、加长停留时间，再点右边的按钮看看效果——页面里所有通知都会跟着变。
          </p>
        </div>

        <div className="console" data-reveal>
          <aside className="console__panel" aria-label="Toaster 参数">
            <div className="console__group">
              <div className="console__label">
                <span>停靠位置</span>
                <small>position</small>
              </div>
              <div className="pos-grid" role="group" aria-label="停靠位置">
                {POSITIONS.map((position) => (
                  <button
                    key={position.value}
                    type="button"
                    className={`pos-btn${config.position === position.value ? " is-active" : ""}`}
                    onClick={() => update({ position: position.value as Position })}
                    aria-pressed={config.position === position.value}
                  >
                    <span className="pos-glyph" data-pos={position.value} aria-hidden="true">
                      <i />
                    </span>
                    {position.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="console__group">
              <div className="console__label">
                <span>主题</span>
                <small>theme</small>
              </div>
              <div className="segmented" role="group" aria-label="Toast 主题">
                {(
                  [
                    { value: "site", label: "跟随站点" },
                    { value: "light", label: "浅色" },
                    { value: "dark", label: "深色" },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={config.theme === option.value ? "is-active" : ""}
                    onClick={() => update({ theme: option.value })}
                    aria-pressed={config.theme === option.value}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="console__group console__group--toggles">
              <Toggle
                label="语义色"
                hint="richColors"
                checked={config.richColors}
                onChange={(value) => update({ richColors: value })}
              />
              <Toggle
                label="默认展开"
                hint="expand"
                checked={config.expand}
                onChange={(value) => update({ expand: value })}
              />
              <Toggle
                label="关闭按钮"
                hint="closeButton"
                checked={config.closeButton}
                onChange={(value) => update({ closeButton: value })}
              />
              <Toggle
                label="反色"
                hint="invert"
                checked={config.invert}
                onChange={(value) => update({ invert: value })}
              />
            </div>

            <div className="console__group console__group--sliders">
              <Slider
                label="停留时间"
                value={config.duration}
                min={1000}
                max={10000}
                step={500}
                display={`${(config.duration / 1000).toFixed(1)} 秒`}
                onChange={(value) => update({ duration: value })}
              />
              <Slider
                label="可见条数"
                value={config.visibleToasts}
                min={1}
                max={6}
                step={1}
                display={`${config.visibleToasts} 条`}
                onChange={(value) => update({ visibleToasts: value })}
              />
              <Slider
                label="卡片间距"
                value={config.gap}
                min={4}
                max={24}
                step={2}
                display={`${config.gap}px`}
                onChange={(value) => update({ gap: value })}
              />
              <Slider
                label="视口偏移"
                value={config.offset}
                min={8}
                max={64}
                step={4}
                display={`${config.offset}px`}
                onChange={(value) => update({ offset: value })}
              />
            </div>

            <button type="button" className="console__reset" onClick={reset} disabled={isDefault}>
              <Icon name="undo" size={14} />
              恢复默认参数
            </button>
          </aside>

          <div className="console__preview">
            <div className="console__browser">
              <span className="console__browser-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="console__url">sonner.ndjp.net</span>
              <span className="console__stat">{currentPosLabel}</span>
              <span className="console__live">
                <i aria-hidden="true" />
                活跃 {activeCount} 条
              </span>
            </div>
            <div className="console__canvas">
              <div className="console__canvas-head">
                <h3>触发一条通知</h3>
                <p>
                  下面每个按钮都调用真实的 <code>sonner</code> API。Toast
                  会按你设置的位置出现在浏览器视口的边缘。
                </p>
              </div>
              <div className="trigger-grid">
                {triggers.map((trigger) => (
                  <button
                    key={trigger.label}
                    type="button"
                    className={`trigger-btn${trigger.tone ? ` trigger-btn--${trigger.tone}` : ""}`}
                    onClick={trigger.run}
                  >
                    <Icon name={trigger.icon} size={16} />
                    {trigger.label}
                  </button>
                ))}
                <button
                  type="button"
                  className="trigger-btn trigger-btn--accent"
                  onClick={fireBurst}
                >
                  <Icon name="layers" size={16} />
                  堆叠连发 ×3
                </button>
                <button
                  type="button"
                  className="trigger-btn trigger-btn--ghost"
                  disabled={activeCount === 0}
                  onClick={() => toast.dismiss()}
                >
                  <Icon name="close" size={16} />
                  清空全部{activeCount > 0 ? ` (${activeCount})` : ""}
                </button>
              </div>
              <div className="console__livecode">
                <div className="console__livecode-head">
                  <div>
                    <span>当前配置</span>
                    <small>已省略与默认值相同的属性</small>
                  </div>
                  <CopyButton text={jsxPreview} className="codeblock__copy" />
                </div>
                <pre>
                  <code>
                    {jsxTokens.map((token, index) =>
                      token.type ? (
                        <span key={index} className={`tok-${token.type}`}>
                          {token.text}
                        </span>
                      ) : (
                        token.text
                      ),
                    )}
                  </code>
                </pre>
              </div>
              <div className="console__hint">
                <span>
                  <kbd>⌥</kbd> / <kbd>Alt</kbd> + <kbd>T</kbd> 展开列表
                </span>
                <span>
                  <kbd>Esc</kbd> 收起
                </span>
                <span>滑动卡片即可关闭</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function runShowcaseSnippet(id: string) {
  if (id === "basic") {
    toast.success("文章已发布", {
      description: "3 个文件已提交到 main 分支。",
    });
    return;
  }
  if (id === "promise") {
    const task = new Promise<{ title: string }>((resolve) => {
      window.setTimeout(() => resolve({ title: "在代码里写一封长信" }), 1800);
    });
    toast.promise(task, {
      loading: "正在保存文章…",
      success: (post) => `已发布《${post.title}》`,
      error: (error) => `保存失败：${error.message}`,
    });
    return;
  }
  if (id === "styling") {
    toast("已应用定制样式", {
      description: "圆角 14px 与暖米色卡片。",
      style: {
        borderRadius: 14,
        background: "#fffaf2",
        borderColor: "rgba(23, 19, 15, 0.14)",
        color: "#17130f",
      },
    });
    return;
  }
  toast.success("画布已保存", {
    description: "配置 id 与 toasterId 后可精准投递到指定 Toaster。",
  });
}

function CodeShowcase() {
  const [activeId, setActiveId] = useState(SHOWCASE_SNIPPETS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active =
    SHOWCASE_SNIPPETS.find((snippet) => snippet.id === activeId) ?? SHOWCASE_SNIPPETS[0];

  const handleTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      nextIndex = (index + 1) % SHOWCASE_SNIPPETS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      nextIndex = (index - 1 + SHOWCASE_SNIPPETS.length) % SHOWCASE_SNIPPETS.length;
    } else if (event.key === "Home") {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      nextIndex = SHOWCASE_SNIPPETS.length - 1;
    } else {
      return;
    }
    setActiveId(SHOWCASE_SNIPPETS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section className="section" id="code">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">03 / 代码示例</p>
          <h2 className="section-title">
            几行代码，
            <br />
            立刻上手。
          </h2>
          <p className="section-lede">
            不需要 Provider，不需要全局状态，也不用改构建配置。装好包、放一个
            <code>&lt;Toaster /&gt;</code>，剩下的交给 <code>toast()</code>。
          </p>
        </div>

        <div className="showcase" data-reveal>
          <div className="showcase__tabs" role="tablist" aria-label="代码示例">
            {SHOWCASE_SNIPPETS.map((snippet, index) => {
              const selected = snippet.id === activeId;
              return (
                <button
                  key={snippet.id}
                  id={`showcase-tab-${snippet.id}`}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`showcase-panel-${snippet.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`showcase__tab${selected ? " is-active" : ""}`}
                  onClick={() => setActiveId(snippet.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span className="showcase__tab-no">0{index + 1}</span>
                  <span className="showcase__tab-text">
                    <strong>{snippet.label}</strong>
                    <small>{snippet.title}</small>
                  </span>
                  <Icon name="chevron-right" size={16} />
                </button>
              );
            })}
          </div>

          <div
            id={`showcase-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`showcase-tab-${active.id}`}
            className="showcase__panel"
          >
            <p className="showcase__desc">{active.description}</p>
            <CodeBlock
              code={active.code}
              lang={active.lang}
              filename={active.filename}
              action={
                <button
                  type="button"
                  className="codeblock__run"
                  onClick={() => runShowcaseSnippet(active.id)}
                >
                  <Icon name="play" size={12} />
                  运行示例
                </button>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function DocsTeaser() {
  return (
    <section className="section section--docs-teaser" id="docs">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">04 / 文档</p>
          <h2 className="section-title">
            从第一条通知，
            <br />
            到完全掌控。
          </h2>
          <p className="section-lede">
            五篇文档覆盖安装、API、样式与进阶用法，全部对照 Sonner {SONNER_VERSION}
            源码与官方文档整理，示例可直接复制。
          </p>
        </div>

        <div className="doc-cards">
          {DOC_PAGES.map((page, index) => (
            <a className="doc-card" href={`#/docs/${page.slug}`} key={page.slug} data-reveal>
              <span className="doc-card__no">0{index + 1}</span>
              <span className="doc-card__group">{page.group}</span>
              <h3>{page.label}</h3>
              <p>{page.blurb}</p>
              <span className="doc-card__more">阅读文档</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing">
      <div className="wrap closing__inner" data-reveal>
        <p className="eyebrow">开始使用</p>
        <h2>
          下一条通知，
          <br />
          交给 Sonner。
        </h2>
        <p className="closing__lede">
          开源、MIT 许可、零运行时依赖。现在装上它，或者先去文档里逛一圈。
        </p>
        <div className="closing__actions">
          <a className="btn btn--primary btn--lg" href="#/docs/getting-started">
            阅读快速开始
          </a>
          <a
            className="btn btn--ghost btn--lg"
            href="https://github.com/emilkowalski/sonner"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" size={17} />
            GitHub 仓库
          </a>
        </div>
        <InstallBar variant="pill" centered />
      </div>
    </section>
  );
}

export default function Home({ onSection }: HomeProps) {
  useReveal([]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("sonner-cn-welcomed") === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const timer = window.setTimeout(() => {
      if (toast.getHistory().length > 0) return;
      toast("欢迎来到 Sonner", {
        description: "这是一条真实的 Toast，点点看，或者去调参台改改它。",
        icon: <Icon name="spark" size={17} />,
      });
      try {
        sessionStorage.setItem("sonner-cn-welcomed", "1");
      } catch {
        // 忽略存储失败
      }
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Hero onSection={onSection} />
      <Ticker />
      <Features />
      <Playground />
      <CodeShowcase />
      <DocsTeaser />
      <Closing />
    </>
  );
}
