export type CodeLang = "tsx" | "bash" | "css";

export interface Token {
  text: string;
  type: string | null;
}

const TOKEN_PATTERNS: Record<CodeLang, string> = {
  tsx: "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|(`(?:\\\\[\\s\\S]|[^`\\\\])*`|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*')|\\b(import|from|export|default|function|const|let|var|return|if|else|await|async|new|true|false|null|undefined|type|interface|throw|try|catch|finally|of|in|as|typeof|void|extends|readonly|switch|case|break|continue|for|while)\\b|\\b([A-Z][A-Za-z0-9_]*)\\b|\\b(\\d+(?:\\.\\d+)?)\\b",
  bash: "(#[^\\n]*)|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|\\b(vp|pnpm|npm|npx|yarn|bun|add|install|create|run|dlx)\\b|(--?[a-zA-Z][\\w-]*)",
  css: "(\\/\\*[\\s\\S]*?\\*\\/)|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|(--[\\w-]+)|(\\[[^\\]]+\\])|(#[0-9a-fA-F]{3,8}\\b)|(\\b\\d+(?:\\.\\d+)?(?:(?:px|rem|em|s|ms|vh|vw)\\b|%)?)",
};

const TOKEN_CLASSES: Record<CodeLang, (string | null)[]> = {
  tsx: ["c", "s", "k", "t", "n"],
  bash: ["c", "s", "k", "n"],
  css: ["c", "s", "v", "sel", "n", "n"],
};

export function tokenize(code: string, lang: CodeLang): Token[] {
  const regex = new RegExp(TOKEN_PATTERNS[lang], "g");
  const classes = TOKEN_CLASSES[lang];
  const tokens: Token[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(code);

  while (match !== null) {
    if (match[0].length === 0) {
      regex.lastIndex += 1;
    } else {
      if (match.index > lastIndex) {
        tokens.push({ text: code.slice(lastIndex, match.index), type: null });
      }
      let tokenClass: string | null = null;
      for (let group = 1; group < match.length; group += 1) {
        if (match[group] !== undefined) {
          tokenClass = classes[group - 1] ?? null;
          break;
        }
      }
      tokens.push({ text: match[0], type: tokenClass });
      lastIndex = regex.lastIndex;
    }
    match = regex.exec(code);
  }

  if (lastIndex < code.length) {
    tokens.push({ text: code.slice(lastIndex), type: null });
  }
  return tokens;
}
