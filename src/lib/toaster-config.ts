import { createContext, useContext, type Dispatch, type SetStateAction } from "react";
import type { Position } from "./site";

export interface ToasterConfig {
  position: Position;
  theme: "site" | "light" | "dark";
  richColors: boolean;
  expand: boolean;
  closeButton: boolean;
  invert: boolean;
  duration: number;
  visibleToasts: number;
  gap: number;
  offset: number;
}

export const DEFAULT_TOASTER_CONFIG: ToasterConfig = {
  position: "bottom-right",
  theme: "site",
  richColors: true,
  expand: false,
  closeButton: true,
  invert: false,
  duration: 4000,
  visibleToasts: 3,
  gap: 14,
  offset: 24,
};

export function isDefaultToasterConfig(config: ToasterConfig): boolean {
  return (
    config.position === DEFAULT_TOASTER_CONFIG.position &&
    config.theme === DEFAULT_TOASTER_CONFIG.theme &&
    config.richColors === DEFAULT_TOASTER_CONFIG.richColors &&
    config.expand === DEFAULT_TOASTER_CONFIG.expand &&
    config.closeButton === DEFAULT_TOASTER_CONFIG.closeButton &&
    config.invert === DEFAULT_TOASTER_CONFIG.invert &&
    config.duration === DEFAULT_TOASTER_CONFIG.duration &&
    config.visibleToasts === DEFAULT_TOASTER_CONFIG.visibleToasts &&
    config.gap === DEFAULT_TOASTER_CONFIG.gap &&
    config.offset === DEFAULT_TOASTER_CONFIG.offset
  );
}

/**
 * 生成尽量精简、可直接复制的 `<Toaster />` JSX：
 * 省略与 Sonner 2.0.8 默认值相同的属性，布尔属性使用简写。
 */
export function formatToasterJsx(config: ToasterConfig): string {
  const props: string[] = [];

  if (config.position !== "bottom-right") {
    props.push(`position="${config.position}"`);
  }
  const themeProp = config.theme === "site" ? "system" : config.theme;
  if (themeProp !== "light") {
    props.push(`theme="${themeProp}"`);
  }
  if (config.richColors) {
    props.push("richColors");
  }
  if (config.expand) {
    props.push("expand");
  }
  if (config.closeButton) {
    props.push("closeButton");
  }
  if (config.invert) {
    props.push("invert");
  }
  if (config.duration !== 4000) {
    props.push(`duration={${config.duration}}`);
  }
  if (config.visibleToasts !== 3) {
    props.push(`visibleToasts={${config.visibleToasts}}`);
  }
  if (config.gap !== 14) {
    props.push(`gap={${config.gap}}`);
  }
  if (config.offset !== 24) {
    props.push(`offset={${config.offset}}`);
  }

  if (props.length === 0) {
    return "<Toaster />";
  }

  const inline = `<Toaster ${props.join(" ")} />`;
  if (props.length <= 2 && inline.length <= 48) {
    return inline;
  }

  return `<Toaster\n${props.map((prop) => `  ${prop}`).join("\n")}\n/>`;
}

export interface ToasterConfigContextValue {
  config: ToasterConfig;
  setConfig: Dispatch<SetStateAction<ToasterConfig>>;
  update: (patch: Partial<ToasterConfig>) => void;
  reset: () => void;
}

export const ToasterConfigContext = createContext<ToasterConfigContextValue | null>(null);

export function useToasterConfig(): ToasterConfigContextValue {
  const value = useContext(ToasterConfigContext);
  if (!value) {
    throw new Error("useToasterConfig 必须在 ToasterConfigContext 内使用");
  }
  return value;
}
