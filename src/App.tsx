import { useCallback, useEffect, useMemo, useState } from "react";
import { Toaster } from "sonner";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import {
  DEFAULT_TOASTER_CONFIG,
  ToasterConfigContext,
  type ToasterConfig,
} from "./lib/toaster-config";
import { useRoute, useSiteTheme } from "./lib/site";
import Docs from "./pages/Docs";
import Home from "./pages/Home";

export default function App() {
  const route = useRoute();
  const { theme, toggleTheme } = useSiteTheme();
  const [config, setConfig] = useState<ToasterConfig>(DEFAULT_TOASTER_CONFIG);

  const update = useCallback((patch: Partial<ToasterConfig>) => {
    setConfig((current) => ({ ...current, ...patch }));
  }, []);

  const reset = useCallback(() => setConfig(DEFAULT_TOASTER_CONFIG), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [route]);

  const goSection = useCallback(
    (id: string) => {
      const scroll = () => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      if (route.name !== "home") {
        window.location.hash = "#/";
        window.setTimeout(scroll, 90);
      } else {
        scroll();
      }
    },
    [route],
  );

  const contextValue = useMemo(
    () => ({ config, setConfig, update, reset }),
    [config, update, reset],
  );

  const toastTheme = config.theme === "site" ? theme : config.theme;

  return (
    <ToasterConfigContext.Provider value={contextValue}>
      <div className="site">
        <Header route={route} theme={theme} onToggleTheme={toggleTheme} onSection={goSection} />
        <main className="site-main">
          {route.name === "home" ? <Home onSection={goSection} /> : <Docs slug={route.slug} />}
        </main>
        <Footer />
        <Toaster
          position={config.position}
          theme={toastTheme}
          richColors={config.richColors}
          expand={config.expand}
          closeButton={config.closeButton}
          duration={config.duration}
          visibleToasts={config.visibleToasts}
          gap={config.gap}
          offset={config.offset}
        />
      </div>
    </ToasterConfigContext.Provider>
  );
}
