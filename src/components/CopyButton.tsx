import { useEffect, useRef, useState } from "react";
import { copyText } from "../lib/clipboard";
import { Icon } from "./Icons";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyButton({ text, label, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <button
        type="button"
        className={`copy-btn${copied ? " is-copied" : ""}${className ? ` ${className}` : ""}`}
        onClick={handleCopy}
        aria-label={copied ? "已复制" : label ? `复制${label}` : "复制"}
        title={copied ? "已复制" : "复制"}
      >
        <Icon name={copied ? "check" : "copy"} size={15} />
        {label ? <span>{copied ? "已复制" : label}</span> : null}
      </button>
      <span className="sr-only" aria-live="polite" role="status">
        {copied ? "已复制到剪贴板" : ""}
      </span>
    </>
  );
}
