import { demoCheckout, demoProducts, type DemoItem, type DemoReceipt } from "./demo-shop";
export const DEMO_KEY = "cookie-demo.cart.v1";
export const MAX_BYTES = 24000;
export type DemoHistory = DemoReceipt & { reference: string };
export type SavedDemo = { version: 1; items: DemoItem[]; wishlist: number[]; history: DemoHistory[] };
export const emptyDemo = (): SavedDemo => ({ version: 1, items: [], wishlist: [], history: [] });
function record(value: unknown): value is Record<string, unknown> { return !!value && typeof value === "object" && !Array.isArray(value); }
function keys(value: Record<string, unknown>, expected: string[]) { return Object.keys(value).sort().join() === expected.sort().join(); }
export function validateSaved(value: unknown): SavedDemo | null {
  if (!record(value) || !keys(value, ["version", "items", "wishlist", "history"]) || value.version !== 1 || !Array.isArray(value.items) || !Array.isArray(value.wishlist) || !Array.isArray(value.history)) return null;
  const validItems = (items: unknown): items is DemoItem[] => Array.isArray(items) && items.length <= 10 && items.every(i => record(i) && keys(i, ["productId", "quantity"])) && (!items.length || !!demoCheckout(items));
  if (!validItems(value.items) || value.wishlist.length > 10 || new Set(value.wishlist).size !== value.wishlist.length || value.wishlist.some(id => !demoProducts.some(p => p.id === id)) || value.history.length > 8) return null;
  if (value.history.some(h => !record(h) || !keys(h, ["kind", "items", "subtotal", "reference"]) || h.kind !== "SIMULASI" || typeof h.reference !== "string" || !/^DEMO-[a-f0-9-]{36}$/.test(h.reference) || !validItems(h.items) || !h.items.length || demoCheckout(h.items)?.subtotal !== h.subtotal)) return null;
  if (new Set(value.history.map(h => h.reference)).size !== value.history.length) return null;
  return value as SavedDemo;
}
export function decodeDemo(raw: string | null): SavedDemo | null {
  if (raw === null) return emptyDemo();
  if (raw.length > MAX_BYTES) return null;
  try { return validateSaved(JSON.parse(raw)); } catch { return null; }
}
type StoragePort = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function loadDemo(storage: StoragePort): { value: SavedDemo; status: "ready" | "corrupt" | "unavailable" } {
  try { const value = decodeDemo(storage.getItem(DEMO_KEY)); return { value: value ?? emptyDemo(), status: value ? "ready" : "corrupt" }; } catch { return { value: emptyDemo(), status: "unavailable" }; }
}
export function saveDemo(storage: StoragePort, value: SavedDemo) {
  try { if (!validateSaved(value)) return false; const raw = JSON.stringify(value); if (raw.length > MAX_BYTES) return false; storage.setItem(DEMO_KEY, raw); return true; } catch { return false; }
}
export function resetDemo(storage: StoragePort, consent: boolean) {
  if (!consent) return false;
  try { storage.removeItem(DEMO_KEY); return true; } catch { return false; }
}
