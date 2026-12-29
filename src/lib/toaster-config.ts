import { createContext, useContext, type Dispatch, type SetStateAction } from "react";
import type { Position } from "./site";

export interface ToasterConfig {
  position: Position;
  theme: "site" | "light" | "dark";
  richColors: boolean;
  expand: boolean;
  closeButton: boolean;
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
  duration: 4000,
  visibleToasts: 3,
  gap: 14,
  offset: 32,
};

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
