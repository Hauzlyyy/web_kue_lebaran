import type { Metadata } from "next";
import { Suspense } from "react";
import { DemoApp } from "@/components/demo-app";
import "./globals.css";
import "./polish.css";
import "./atelier.css";
export const metadata: Metadata = {
  title: { default: "Demo Kue — Simulasi Belanja", template: "%s | Demo Kue" },
  description: "Jelajahi sepuluh contoh kue dan coba belanja simulasi tanpa pembayaran nyata.",
  openGraph: { title: "Demo Kue — Simulasi Belanja", description: "Simulasi belanja dengan penanda produk grafis dan tanpa pembayaran nyata.", type: "website", locale: "id_ID" },
  robots: { index: true, follow: true },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="id"><body><Suspense fallback={<main className="container loading-state">Menyiapkan koleksi…</main>}><DemoApp>{children}</DemoApp></Suspense></body></html>; }
