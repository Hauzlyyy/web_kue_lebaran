import { products, type Product } from "./products";

export function aliasError(value: string): string {
  const length = Array.from(value.trim()).length;
  if (length < 2 || length > 40) {
    return "Masukkan nama alias minimal 2 dan maksimal 40 karakter. Spasi di awal dan akhir tidak dihitung.";
  }
  return "";
}

// Independent simulation values. Never read from, or written back to, a database.
export const demoProducts: Product[] = products.map(product => ({
  ...product, sample: true, stock: 20,
}));
export type DemoItem = { productId: number; quantity: number };
export type DemoReceipt = { kind: "SIMULASI"; items: DemoItem[]; subtotal: number };
export function demoQuantity(items: DemoItem[], id: number, quantity: number): DemoItem[] {
  const product = demoProducts.find(p => p.id === id);
  if (!product || !Number.isSafeInteger(quantity) || quantity < 0 || quantity > product.stock) return items;
  return [...items.filter(item => item.productId !== id), ...(quantity ? [{ productId: id, quantity }] : [])];
}
export function demoSubtotal(items: DemoItem[]) {
  return items.reduce((sum, item) => sum + (demoProducts.find(p => p.id === item.productId)?.price ?? 0) * item.quantity, 0);
}
export function demoCheckout(items: DemoItem[]): DemoReceipt | null {
  if (!items.length || new Set(items.map(i => i.productId)).size !== items.length || items.some(item => !demoProducts.some(p => p.id === item.productId && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= p.stock))) return null;
  return { kind: "SIMULASI", items: items.map(item => ({ ...item })), subtotal: demoSubtotal(items) };
}
