import { describe, expect, it } from "vite-plus/test";
import { tokenize } from "./highlight";

describe("tokenize", () => {
  it("highlights TSX keywords, comments, strings, components, and numbers", () => {
    const code = '// comment\nconst x = 42;\nthrow new Error("boom");\n<Toaster />';
    const tokens = tokenize(code, "tsx");
    expect(tokens).toContainEqual({ text: "// comment", type: "c" });
    expect(tokens).toContainEqual({ text: "const", type: "k" });
    expect(tokens).toContainEqual({ text: "42", type: "n" });
    expect(tokens).toContainEqual({ text: "throw", type: "k" });
    expect(tokens).toContainEqual({ text: "new", type: "k" });
    expect(tokens).toContainEqual({ text: '"boom"', type: "s" });
    expect(tokens).toContainEqual({ text: "Toaster", type: "t" });
    expect(tokens.map((t) => t.text).join("")).toBe(code);
  });

  it("highlights CSS variables, attribute selectors, hex colors, and percentages", () => {
    const code =
      '[data-sonner-theme="light"] { --normal-bg: #fffaf2; --success-bg: hsl(143, 85%, 96%); width: 356px; }';
    const tokens = tokenize(code, "css");
    expect(tokens).toContainEqual({ text: '[data-sonner-theme="light"]', type: "sel" });
    expect(tokens).toContainEqual({ text: "--normal-bg", type: "v" });
    expect(tokens).toContainEqual({ text: "#fffaf2", type: "n" });
    expect(tokens).toContainEqual({ text: "85%", type: "n" });
    expect(tokens).toContainEqual({ text: "96%", type: "n" });
    expect(tokens).toContainEqual({ text: "356px", type: "n" });
    expect(tokens.map((t) => t.text).join("")).toBe(code);
  });

  it("highlights Bash commands including vp and flags", () => {
    const code = "vp check --fix && pnpm add sonner";
    const tokens = tokenize(code, "bash");
    expect(tokens).toContainEqual({ text: "vp", type: "k" });
    expect(tokens).toContainEqual({ text: "--fix", type: "n" });
    expect(tokens).toContainEqual({ text: "pnpm", type: "k" });
    expect(tokens).toContainEqual({ text: "add", type: "k" });
    expect(tokens.map((t) => t.text).join("")).toBe(code);
  });
});
