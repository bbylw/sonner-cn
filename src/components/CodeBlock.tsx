import type { ReactNode } from "react";
import { CopyButton } from "./CopyButton";

export type CodeLang = "tsx" | "bash" | "css";

const TOKEN_PATTERNS: Record<CodeLang, string> = {
  tsx: "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|(`(?:\\\\[\\s\\S]|[^`\\\\])*`|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*')|\\b(import|from|export|default|function|const|let|var|return|if|else|await|async|new|true|false|null|undefined|type|interface)\\b|\\b([A-Z][A-Za-z0-9_]*)\\b|\\b(\\d+(?:\\.\\d+)?)\\b",
  bash: "(#[^\\n]*)|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|\\b(pnpm|npm|npx|yarn|bun|add|install|create|run|dlx)\\b|(--?[a-zA-Z][\\w-]*)",
  css: "(\\/\\*[\\s\\S]*?\\*\\/)|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|(--[\\w-]+)|(\\[[^\\]]+\\])|(#[0-9a-fA-F]{3,8}\\b)|(\\b\\d+(?:\\.\\d+)?(?:px|rem|em|%|s|ms|vh|vw)?\\b)",
};

const TOKEN_CLASSES: Record<CodeLang, (string | null)[]> = {
  tsx: ["c", "s", "k", "t", "n"],
  bash: ["c", "s", "k", "n"],
  css: ["c", "s", "v", "sel", "n", "n"],
};

function highlight(code: string, lang: CodeLang): ReactNode[] {
  const regex = new RegExp(TOKEN_PATTERNS[lang], "g");
  const classes = TOKEN_CLASSES[lang];
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null = regex.exec(code);

  while (match !== null) {
    if (match[0].length === 0) {
      regex.lastIndex += 1;
    } else {
      if (match.index > lastIndex) {
        nodes.push(code.slice(lastIndex, match.index));
      }
      let tokenClass: string | null = null;
      for (let group = 1; group < match.length; group += 1) {
        if (match[group] !== undefined) {
          tokenClass = classes[group - 1] ?? null;
          break;
        }
      }
      if (tokenClass) {
        nodes.push(
          <span key={`tok-${key}`} className={`tok-${tokenClass}`}>
            {match[0]}
          </span>,
        );
        key += 1;
      } else {
        nodes.push(match[0]);
      }
      lastIndex = regex.lastIndex;
    }
    match = regex.exec(code);
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }
  return nodes;
}

interface CodeBlockProps {
  code: string;
  lang?: CodeLang;
  filename?: string;
  className?: string;
}

export function CodeBlock({ code, lang = "tsx", filename, className }: CodeBlockProps) {
  const trimmed = code.replace(/^\n+|\n+$/g, "");
  return (
    <div className={`codeblock${className ? ` ${className}` : ""}`}>
      <div className="codeblock__bar">
        <span className="codeblock__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="codeblock__file">{filename ?? lang}</span>
        <CopyButton text={trimmed} className="codeblock__copy" />
      </div>
      <pre className="codeblock__pre">
        <code>{highlight(trimmed, lang)}</code>
      </pre>
    </div>
  );
}
