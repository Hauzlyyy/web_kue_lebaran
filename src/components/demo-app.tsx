"use client";
import { usePathname } from "next/navigation";
import { DemoProvider, DemoShell, DemoShop } from "./demo-shop";
import { demoProducts } from "@/lib/demo-shop";
export function DemoApp({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const known = ["/", "/demo", "/demo/products", "/demo/cart", "/demo/checkout", "/demo/result", "/demo/login", "/demo/register", "/demo/admin", "/demo/wishlist", "/demo/history"];
  const detail = demoProducts.some(product => path === `/demo/products/${product.slug}`);
  return <DemoProvider><DemoShell>{(known.includes(path) || detail) && <DemoShop/>}{children}</DemoShell></DemoProvider>;
}
