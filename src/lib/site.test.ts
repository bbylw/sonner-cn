import { describe, expect, it } from "vite-plus/test";
import { DOC_GROUPS, DOC_PAGES, DOC_SECTIONS, getInstallCommand, parseHash } from "./site";

describe("parseHash", () => {
  it("parses home routes and section anchors", () => {
    expect(parseHash("")).toEqual({ name: "home" });
    expect(parseHash("#/")).toEqual({ name: "home" });
    expect(parseHash("#/#playground")).toEqual({ name: "home", anchor: "playground" });
    expect(parseHash("#features")).toEqual({ name: "home", anchor: "features" });
    expect(parseHash("#docs")).toEqual({ name: "home", anchor: "docs" });
    expect(parseHash("#/#docs")).toEqual({ name: "home", anchor: "docs" });
    expect(parseHash("#unknown")).toEqual({ name: "home" });
  });

  it("parses doc routes and deep-link anchors", () => {
    expect(parseHash("#/docs")).toEqual({
      name: "docs",
      slug: "getting-started",
      anchor: undefined,
    });
    expect(parseHash("#/docs/")).toEqual({
      name: "docs",
      slug: "getting-started",
      anchor: undefined,
    });
    expect(parseHash("#/docs/toast")).toEqual({ name: "docs", slug: "toast", anchor: undefined });
    expect(parseHash("#/docs/toast#promise")).toEqual({
      name: "docs",
      slug: "toast",
      anchor: "promise",
    });
    expect(parseHash("#/docs/styling#css-vars")).toEqual({
      name: "docs",
      slug: "styling",
      anchor: "css-vars",
    });
  });

  it("falls back to home for invalid doc slugs", () => {
    expect(parseHash("#/docs/not-a-page")).toEqual({ name: "home" });
    expect(parseHash("#/other/toast")).toEqual({ name: "home" });
  });
});

describe("doc metadata consistency", () => {
  it("covers every DOC_PAGES slug in DOC_GROUPS and DOC_SECTIONS", () => {
    const groupSlugs = DOC_GROUPS.flatMap((group) => group.slugs).sort();
    const pageSlugs = DOC_PAGES.map((page) => page.slug).sort();
    expect(groupSlugs).toEqual(pageSlugs);

    for (const slug of pageSlugs) {
      expect(DOC_SECTIONS[slug].length).toBeGreaterThan(0);
      const ids = new Set(DOC_SECTIONS[slug].map((section) => section.id));
      expect(ids.size).toBe(DOC_SECTIONS[slug].length);
    }
  });
});

describe("getInstallCommand", () => {
  it("formats commands for all package managers", () => {
    expect(getInstallCommand("pnpm")).toBe("pnpm add sonner");
    expect(getInstallCommand("npm")).toBe("npm install sonner");
    expect(getInstallCommand("yarn")).toBe("yarn add sonner");
    expect(getInstallCommand("bun")).toBe("bun add sonner");
  });
});
