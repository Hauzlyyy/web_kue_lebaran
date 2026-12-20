/** Adapted from Lucide 0.468.0 (f12b0de177fbc2a6795e99be065887e72b237123).
 * ISC / Feather MIT notices: third-party/lucide/0.468.0/.
 * Only SVG geometry is adapted; the existing Icon API and styling are retained.
 */
import type { CSSProperties, ReactNode } from "react";
export function Icon({ name, size = 20, style }: {
    name: "bag" | "user" | "search" | "arrow" | "menu" | "close" | "leaf" | "gift" | "box" | "check" | "trash";
    size?: number;
    style?: CSSProperties;
}) {
    const paths: Record<typeof name, ReactNode> = {
        bag: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
  <path d="M3 6h18" />
  <path d="M16 10a4 4 0 0 1-8 0" /></>,
        user: <><circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" /></>,
        search: <><circle cx="11" cy="11" r="8" />
  <path d="m21 21-4.3-4.3" /></>,
        arrow: <><path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" /></>,
        menu: <><line x1="4" x2="20" y1="12" y2="12" />
  <line x1="4" x2="20" y1="6" y2="6" />
  <line x1="4" x2="20" y1="18" y2="18" /></>,
        close: <><path d="M18 6 6 18" />
  <path d="m6 6 12 12" /></>,
        leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></>,
        gift: <><rect x="3" y="8" width="18" height="4" rx="1" />
  <path d="M12 8v13" />
  <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
  <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" /></>,
        box: <><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
  <path d="M12 22V12" />
  <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
  <path d="m7.5 4.27 9 5.15" /></>,
        check: <><path d="M20 6 9 17l-5-5" /></>,
        trash: <><path d="M3 6h18" />
  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  <line x1="10" x2="10" y1="11" y2="17" />
  <line x1="14" x2="14" y1="11" y2="17" /></>,
    };
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>{paths[name]}</svg>;
}
