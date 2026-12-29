import { useMemo, type ReactNode } from "react";
import { tokenize, type CodeLang } from "../lib/highlight";
import { CopyButton } from "./CopyButton";

export type { CodeLang };

interface CodeBlockProps {
  code: string;
  lang?: CodeLang;
  filename?: string;
  className?: string;
  action?: ReactNode;
}

export function CodeBlock({ code, lang = "tsx", filename, className, action }: CodeBlockProps) {
  const trimmed = code.replace(/^\n+|\n+$/g, "");
  const tokens = useMemo(() => tokenize(trimmed, lang), [trimmed, lang]);

  return (
    <div className={`codeblock${className ? ` ${className}` : ""}`}>
      <div className="codeblock__bar">
        <span className="codeblock__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="codeblock__file">{filename ?? lang}</span>
        {action}
        <CopyButton text={trimmed} className="codeblock__copy" />
      </div>
      <pre className="codeblock__pre">
        <code>
          {tokens.map((token, index) =>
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
  );
}
