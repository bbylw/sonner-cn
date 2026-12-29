import type { ReactNode } from "react";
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
      <table>
        <thead>
          <tr>
            <th>属性</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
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
