import { useEffect, useRef, useState, type ReactNode } from "react";
import { copyText } from "../lib/clipboard";
import type { DocSlug } from "../lib/site";
import { Icon } from "./Icons";

export function Callout({
  tone = "tip",
  title,
  children,
}: {
  tone?: "tip" | "warn" | "info";
  title: string;
  children: ReactNode;
}) {
  const icon = tone === "warn" ? "alert" : tone === "info" ? "info" : "spark";
  return (
    <aside className={`callout callout--${tone}`}>
      <span className="callout__icon">
        <Icon name={icon} size={17} />
      </span>
      <div className="callout__body">
        <strong>{title}</strong>
        <div className="callout__content">{children}</div>
      </div>
    </aside>
  );
}

export interface PropRow {
  name: string;
  type: string;
  defaultValue: string;
  desc: ReactNode;
}

export function PropTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="table-wrap">
      <table className="prop-table">
        <thead>
          <tr>
            <th scope="col">属性</th>
            <th scope="col">类型</th>
            <th scope="col">默认值</th>
            <th scope="col">说明</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <code>{row.name}</code>
              </td>
              <td>
                <code>{row.type}</code>
              </td>
              <td>
                {row.defaultValue === "—" ? (
                  <span className="muted">—</span>
                ) : (
                  <code>{row.defaultValue}</code>
                )}
              </td>
              <td>{row.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="inline-kbd">{children}</kbd>;
}

export function DocHeading({
  id,
  slug,
  children,
}: {
  id: string;
  slug: DocSlug;
  children: ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleAnchor = async () => {
    const hash = `#/docs/${slug}#${id}`;
    window.history.replaceState(null, "", hash);
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    const ok = await copyText(url);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <h2 id={id} className="doc-heading">
      <span>{children}</span>
      <button
        type="button"
        className={`doc-heading__anchor${copied ? " is-copied" : ""}`}
        onClick={handleAnchor}
        aria-label={copied ? "已复制本节链接" : "复制本节链接"}
        title={copied ? "已复制链接" : "复制本节链接"}
      >
        <span aria-hidden="true">{copied ? <Icon name="check" size={14} /> : "#"}</span>
        {copied ? <span className="doc-heading__toast">已复制链接</span> : null}
      </button>
    </h2>
  );
}

export interface LiveDemoAction {
  label: string;
  tone?: "primary" | "ok" | "bad" | "warn" | "info" | "ghost";
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
}

export function LiveDemo({
  title = "在线试一试",
  actions,
  status,
}: {
  title?: string;
  actions: LiveDemoAction[];
  status?: ReactNode;
}) {
  return (
    <div className="live-demo">
      <div className="live-demo__head">
        <span className="live-demo__badge">
          <i aria-hidden="true" />
          {title}
        </span>
        {status ? <span className="live-demo__status">{status}</span> : null}
      </div>
      <div className="live-demo__actions">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            disabled={action.disabled}
            aria-pressed={action.active}
            className={`live-demo__btn${action.tone ? ` live-demo__btn--${action.tone}` : ""}${
              action.active ? " is-active" : ""
            }`}
            onClick={action.onClick}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
