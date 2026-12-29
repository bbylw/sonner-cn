import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Toaster } from "sonner";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { SearchModal } from "./components/SearchModal";
import {
  DEFAULT_TOASTER_CONFIG,
  ToasterConfigContext,
  type ToasterConfig,
} from "./lib/toaster-config";
import {
  DOC_PAGES,
  PackageManagerContext,
  readStoredPackageManager,
  useRoute,
  useSiteTheme,
  writeStoredPackageManager,
  type PackageManager,
} from "./lib/site";
import Home from "./pages/Home";

const Docs = lazy(() => import("./pages/Docs"));

const HOME_TITLE = "Sonner · 会呼吸的 React Toast 组件";
const HOME_DESCRIPTION =
  "Sonner：有主见的 React Toast 组件。完整文档、在线调参台与实时示例，几行代码就能拥有会呼吸的通知。";

function scrollToId(id: string): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export default function App() {
  const route = useRoute();
  const { theme, toggleTheme } = useSiteTheme();
  const [config, setConfig] = useState<ToasterConfig>(DEFAULT_TOASTER_CONFIG);
  const [pm, setPmState] = useState<PackageManager>(() => readStoredPackageManager());
  const [searchOpen, setSearchOpen] = useState(false);
  const prevViewRef = useRef<string>("");

  const setPm = useCallback((next: PackageManager) => {
    setPmState(next);
    writeStoredPackageManager(next);
  }, []);

  const update = useCallback((patch: Partial<ToasterConfig>) => {
    setConfig((current) => ({ ...current, ...patch }));
  }, []);

  const reset = useCallback(() => setConfig(DEFAULT_TOASTER_CONFIG), []);

  useEffect(() => {
    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (route.name === "docs") {
      const page = DOC_PAGES.find((entry) => entry.slug === route.slug);
      document.title = page ? `${page.title} · Sonner 文档` : "文档 · Sonner";
      if (metaDesc && page) {
        metaDesc.content = page.blurb;
      }
    } else {
      document.title = HOME_TITLE;
      if (metaDesc) {
        metaDesc.content = HOME_DESCRIPTION;
      }
    }
  }, [route]);

  useEffect(() => {
    const viewKey = route.name === "docs" ? `docs:${route.slug}` : "home";
    const viewChanged = prevViewRef.current !== viewKey;
    prevViewRef.current = viewKey;

    if (route.anchor) {
      let attempts = 0;
      let rafId = 0;
      const tryScroll = () => {
        if (scrollToId(route.anchor!) || attempts >= 20) return;
        attempts += 1;
        rafId = window.requestAnimationFrame(tryScroll);
      };
      rafId = window.requestAnimationFrame(() => {
        rafId = window.requestAnimationFrame(tryScroll);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    if (viewChanged) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    return undefined;
  }, [route]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
        return;
      }
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !searchOpen) {
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target?.isContentEditable
        ) {
          return;
        }
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const goSection = useCallback(
    (id: string) => {
      const targetHash = `#/#${id}`;
      if (route.name === "home" && window.location.hash === targetHash) {
        scrollToId(id);
      } else {
        window.location.hash = targetHash;
        if (route.name === "home") {
          scrollToId(id);
        }
      }
    },
    [route.name],
  );

  const navigateFromSearch = useCallback((href: string) => {
    if (window.location.hash === href) {
      const anchorIdx = href.indexOf("#", 1);
      if (anchorIdx >= 0) {
        scrollToId(href.slice(anchorIdx + 1));
      }
      return;
    }
    window.location.hash = href;
  }, []);

  const contextValue = useMemo(
    () => ({ config, setConfig, update, reset }),
    [config, update, reset],
  );

  const pmContextValue = useMemo(() => ({ pm, setPm }), [pm, setPm]);

  const toastTheme = config.theme === "site" ? theme : config.theme;

  return (
    <PackageManagerContext.Provider value={pmContextValue}>
      <ToasterConfigContext.Provider value={contextValue}>
        <div className="site">
          <a className="skip-link" href="#main-content">
            跳到主要内容
          </a>
          <Header
            route={route}
            theme={theme}
            onToggleTheme={toggleTheme}
            onSection={goSection}
            onOpenSearch={() => setSearchOpen(true)}
          />
          <main id="main-content" className="site-main" tabIndex={-1}>
            {route.name === "home" ? (
              <Home onSection={goSection} />
            ) : (
              <ErrorBoundary key={route.slug}>
                <Suspense
                  fallback={
                    <div className="docs-loading wrap" role="status">
                      正在加载文档…
                    </div>
                  }
                >
                  <Docs slug={route.slug} anchor={route.anchor} />
                </Suspense>
              </ErrorBoundary>
            )}
          </main>
          <Footer />
          <SearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onNavigate={navigateFromSearch}
          />
          <Toaster
            position={config.position}
            theme={toastTheme}
            richColors={config.richColors}
            expand={config.expand}
            closeButton={config.closeButton}
            invert={config.invert}
            duration={config.duration}
            visibleToasts={config.visibleToasts}
            gap={config.gap}
            offset={config.offset}
          />
        </div>
      </ToasterConfigContext.Provider>
    </PackageManagerContext.Provider>
  );
}
