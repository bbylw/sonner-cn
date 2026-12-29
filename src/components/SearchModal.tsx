import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { searchEntries, type SearchEntry } from "../data/search-index";
import { Icon } from "./Icons";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

function highlightMatch(text: string, query: string): ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  if (parts.length <= 1) return text;
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="search-mark">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function SearchDialog({
  onClose,
  onNavigate,
}: {
  onClose: () => void;
  onNavigate: (href: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => searchEntries(query), [query]);

  useEffect(() => {
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const selectEntry = (entry: SearchEntry) => {
    onClose();
    onNavigate(entry.href);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (results.length === 0 ? 0 : (current + 1) % results.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        results.length === 0 ? 0 : (current - 1 + results.length) % results.length,
      );
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      selectEntry(results[activeIndex]);
    }
  };

  return (
    <div
      className="search-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="search-modal"
        role="dialog"
        aria-modal="true"
        aria-label="站内搜索"
        onKeyDown={handleKeyDown}
      >
        <div className="search-modal__head">
          <Icon name="search" size={18} className="search-modal__icon" />
          <input
            ref={inputRef}
            type="search"
            className="search-modal__input"
            placeholder="搜索文档、API、属性或示例…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            aria-label="搜索关键词"
            aria-controls="search-results-list"
            aria-activedescendant={results[activeIndex]?.id}
            autoComplete="off"
          />
          <button
            type="button"
            className="search-modal__esc"
            onClick={onClose}
            aria-label="关闭搜索"
          >
            Esc
          </button>
        </div>

        <ul
          id="search-results-list"
          ref={listRef}
          className="search-modal__list"
          role="listbox"
          aria-label="搜索结果"
        >
          {results.length === 0 ? (
            <li className="search-modal__empty">
              未找到与「<strong>{query}</strong>」相关的内容，试试搜索 <code>promise</code>、
              <code>offset</code> 或 <code>unstyled</code>。
            </li>
          ) : (
            results.map((entry, index) => {
              const active = index === activeIndex;
              return (
                <li key={entry.id} id={entry.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    className={`search-item${active ? " is-active" : ""}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectEntry(entry)}
                  >
                    <span className="search-item__main">
                      <strong>{highlightMatch(entry.title, query)}</strong>
                      <small>{highlightMatch(entry.desc, query)}</small>
                    </span>
                    <span className="search-item__cat">{entry.category}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="search-modal__foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> 选择
          </span>
          <span>
            <kbd>↵</kbd> 跳转
          </span>
          <span>
            <kbd>Esc</kbd> 关闭
          </span>
        </div>
      </div>
    </div>
  );
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  if (!open) return null;
  return <SearchDialog onClose={onClose} onNavigate={onNavigate} />;
}
