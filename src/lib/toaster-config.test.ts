import { describe, expect, it } from "vite-plus/test";
import {
  DEFAULT_TOASTER_CONFIG,
  formatToasterJsx,
  isDefaultToasterConfig,
  type ToasterConfig,
} from "./toaster-config";

const SONNER_DEFAULTS: ToasterConfig = {
  position: "bottom-right",
  theme: "light",
  richColors: false,
  expand: false,
  closeButton: false,
  invert: false,
  duration: 4000,
  visibleToasts: 3,
  gap: 14,
  offset: 24,
};

describe("isDefaultToasterConfig", () => {
  it("detects default and modified configs", () => {
    expect(isDefaultToasterConfig(DEFAULT_TOASTER_CONFIG)).toBe(true);
    expect(isDefaultToasterConfig({ ...DEFAULT_TOASTER_CONFIG, invert: true })).toBe(false);
    expect(isDefaultToasterConfig({ ...DEFAULT_TOASTER_CONFIG, offset: 32 })).toBe(false);
  });
});

describe("formatToasterJsx", () => {
  it("emits bare Toaster when all values match Sonner defaults", () => {
    expect(formatToasterJsx(SONNER_DEFAULTS)).toBe("<Toaster />");
  });

  it("emits concise inline JSX for 1-2 short non-default props", () => {
    expect(formatToasterJsx({ ...SONNER_DEFAULTS, richColors: true })).toBe(
      "<Toaster richColors />",
    );
    expect(formatToasterJsx({ ...SONNER_DEFAULTS, theme: "site", invert: true })).toBe(
      '<Toaster theme="system" invert />',
    );
  });

  it("emits multiline JSX with boolean shorthand for default site config", () => {
    expect(formatToasterJsx(DEFAULT_TOASTER_CONFIG)).toBe(
      ["<Toaster", '  theme="system"', "  richColors", "  closeButton", "/>"].join("\n"),
    );
  });

  it("includes numeric and position overrides only when changed", () => {
    const jsx = formatToasterJsx({
      ...SONNER_DEFAULTS,
      position: "top-center",
      expand: true,
      duration: 6000,
      visibleToasts: 5,
      gap: 10,
      offset: 16,
    });
    expect(jsx).toBe(
      [
        "<Toaster",
        '  position="top-center"',
        "  expand",
        "  duration={6000}",
        "  visibleToasts={5}",
        "  gap={10}",
        "  offset={16}",
        "/>",
      ].join("\n"),
    );
  });
});
