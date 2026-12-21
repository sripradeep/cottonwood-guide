/* Guest tools shared by the Casa and Casita guides (markup and class names match the Veedu Stays guides):
 *  - retractable header (hides on scroll down, returns on scroll up)
 *  - copy-a-link buttons on cards, and #card deep links that land below the header
 *  - quick search over every card on the page (works offline)
 *  - add-to-home-screen manifest + offline service worker registration
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link2, Search } from "lucide-react";

export const HOST_PHONE = "(561) 907-7476";
export const HOST_SMS = "sms:+15619077476";

/** Site root: "/" on guide.grapevinestays.com, "/cottonwood-guide/" on github.io. */
export const SITE_ROOT =
  typeof window !== "undefined" && window.location.hostname.endsWith(".github.io") ? "/cottonwood-guide/" : "/";

export function slugify(text: string) {
  return text.toLowerCase().replace(/&/g, " and ").replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function headerHeight() {
  const h = document.querySelector(".nav");
  return h ? h.getBoundingClientRect().height : 0;
}

/** Scroll so the element sits just under the header, then briefly highlight it. */
export function jumpTo(id: string, smooth = true) {
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight() - 14;
  window.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
  el.classList.remove("search-flash");
  void el.offsetWidth;
  el.classList.add("search-flash");
}

/** Header hides while scrolling down and comes back on any scroll up. */
export function useRetractingHeader(paused = false) {
  const [hidden, setHidden] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const dy = y - lastY;
      if (pausedRef.current || document.documentElement.classList.contains("search-open") || y < headerHeight() + 40) setHidden(false);
      else if (dy > 6) setHidden(true);
      else if (dy < -6) setHidden(false);
      if (Math.abs(dy) > 6) lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onFocus = () => setHidden(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.querySelector(".nav")?.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.querySelector(".nav")?.removeEventListener("focusin", onFocus);
    };
  }, []);
  return hidden && !paused;
}

/** Opening a guide with #card-id lands on that card. */
export function useHashJump() {
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) jumpTo(id, false);
    };
    const t1 = window.setTimeout(go, 150);
    const t2 = window.setTimeout(go, 900); // again once images have laid out
    const onHash = () => jumpTo(decodeURIComponent(window.location.hash.slice(1)), true);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
}

export function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy") ? resolve() : reject();
    } catch (e) {
      reject(e);
    } finally {
      document.body.removeChild(ta);
    }
  });
}

/** Small button that copies a direct link to a card (page URL + #id). */
export function CardLink({ id }: { id: string }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    const url = window.location.href.split("#")[0] + "#" + id;
    copyText(url).then(() => {
      setDone(true);
      window.setTimeout(() => setDone(false), 1800);
    }, () => undefined);
  };
  return (
    <button
      type="button"
      className={`card-link${done ? " done" : ""}`}
      onClick={copy}
      aria-label="Copy a link to this card"
      title="Copy link"
      data-tip={done ? "Link copied" : undefined}
    >
      <Link2 />
    </button>
  );
}

/* ─── Search ─────────────────────────────────────────────────────────────── */

type Entry = { id: string; title: string; cat: string; text: string; boost: number };

/** Every element with data-search-title (and an id) becomes a search result. */
function collectEntries(): Entry[] {
  const out: Entry[] = [];
  document.querySelectorAll<HTMLElement>("[data-search-title][id]").forEach(el => {
    const title = el.dataset.searchTitle || "";
    const text = (el.textContent || "").replace(/\s+/g, " ").trim();
    out.push({ id: el.id, title, cat: el.dataset.searchCat || "", text, boost: Number(el.dataset.searchBoost || 0) });
  });
  return out;
}

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "");

function score(e: Entry, words: string[]) {
  const t = norm(e.title);
  const body = norm(e.text);
  let total = 0;
  for (const w of words) {
    if (t.startsWith(w)) total += 6;
    else if (new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(t)) total += 4;
    else if (t.includes(w)) total += 3;
    else if (body.includes(w)) total += 1;
    else return 0;
  }
  return total + e.boost;
}

function snippet(text: string, words: string[]) {
  const low = norm(text);
  let at = -1;
  for (const w of words) {
    at = low.indexOf(w);
    if (at >= 0) break;
  }
  if (at < 0) return text.slice(0, 110) + (text.length > 110 ? "…" : "");
  const start = Math.max(0, at - 40);
  return (start > 0 ? "…" : "") + text.slice(start, start + 120) + (text.length > start + 120 ? "…" : "");
}

export function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="nav-search" type="button" aria-label="Search this guide" onClick={onClick}>
      <Search />
      <span>Search</span>
    </button>
  );
}

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [entries, setEntries] = useState<Entry[]>([]);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setEntries(collectEntries());
    setQ("");
    setActive(0);
    document.documentElement.classList.add("search-open");
    const t = window.setTimeout(() => input.current?.focus(), 30);
    return () => {
      window.clearTimeout(t);
      document.documentElement.classList.remove("search-open");
    };
  }, [open]);

  const words = useMemo(
    () =>
      norm(q)
        .split(/[^a-z0-9@.$]+/)
        .filter(Boolean)
        .map(w => (w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w)),
    [q]
  );
  const results = useMemo(() => {
    if (!words.length) return entries.filter(e => e.boost >= 2).slice(0, 8);
    return entries
      .map(e => ({ e, s: score(e, words) }))
      .filter(r => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 25)
      .map(r => r.e);
  }, [entries, words]);

  useEffect(() => setActive(0), [q]);

  if (!open) return null;

  const choose = (e: Entry) => {
    onClose();
    window.setTimeout(() => jumpTo(e.id), 60);
  };
  const onKey = (ev: React.KeyboardEvent) => {
    if (ev.key === "Escape") onClose();
    else if (ev.key === "ArrowDown") {
      ev.preventDefault();
      setActive(a => Math.min(a + 1, results.length - 1));
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      setActive(a => Math.max(a - 1, 0));
    } else if (ev.key === "Enter" && results[active]) choose(results[active]);
  };

  return (
    <div
      className="search"
      id="search"
      role="dialog"
      aria-modal="true"
      aria-label="Search this guide"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="search-panel">
        <div className="search-field">
          <Search />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search WiFi, hot tub, wineries, trails…"
            aria-label="Search"
            autoComplete="off"
          />
          <button type="button" className="search-close" onClick={onClose}>
            Cancel
          </button>
        </div>
        <div className="search-label">{words.length ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular"}</div>
        <div className="search-results">
          {results.map((e, i) => (
            <button
              key={e.id}
              type="button"
              className={`search-hit${i === active ? " active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(e)}
            >
              <span className="search-cat">{e.cat}</span>
              <b>{e.title}</b>
              <small>{snippet(e.text.replace(e.title, "").trim(), words)}</small>
            </button>
          ))}
          {words.length > 0 && results.length === 0 && (
            <p className="search-empty">
              No matches. Try another word, or <a href={HOST_SMS}>text your host</a>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** Opens search with "/" or Ctrl/Cmd+K. */
export function useSearchShortcut(open: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
}

/* ─── Home screen + offline ──────────────────────────────────────────────── */

/** Points the page at its own manifest (so "Add to Home Screen" opens this home's guide). */
export function useAppManifest(name: string) {
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "manifest";
      document.head.appendChild(link);
    }
    link.href = `${SITE_ROOT}${name}.webmanifest`;
  }, [name]);
}

/** True on a phone browser that isn't already running the guide as a home-screen app. */
export function canSaveToHomeScreen() {
  if (typeof window === "undefined") return false;
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
  return !standalone && /iphone|ipad|ipod|android/i.test(navigator.userAgent);
}
export const isIOS = () => typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent);

export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol !== "https:" && window.location.hostname !== "localhost") return;
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`${SITE_ROOT}sw.js`, { scope: SITE_ROOT })
      .then(reg => {
        // Cache what this first visit already downloaded, so it works offline right away.
        const urls = performance.getEntriesByType("resource").map(r => r.name);
        urls.push(window.location.href.split("#")[0], SITE_ROOT);
        const send = (w: ServiceWorker | null) => w && w.postMessage({ type: "cache-urls", urls });
        send(reg.active || reg.waiting || reg.installing);
        navigator.serviceWorker.ready.then(r => send(r.active));
      })
      .catch(() => undefined);
  });
}
