import Link from "next/link";
export default function NotFound() { return <section className="container page-space empty-state"><p className="eyebrow">404 · DEMO KUE</p><h1>Halaman belum ditemukan.</h1><p>Mari kembali ke koleksi rasa favorit.</p><Link href="/demo/products" className="button button-primary">Kembali ke koleksi</Link></section>; }
