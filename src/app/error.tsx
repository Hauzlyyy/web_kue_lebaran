"use client";
import { Button } from "@/components/button";
export default function ErrorPage({ reset }: { reset: () => void }) { return <section className="container page-space"><h1>Halaman belum dapat ditampilkan.</h1><p>Data demo Anda tidak akan dihapus. Coba tampilkan halaman kembali.</p><Button className="button button-primary" onClick={reset}>Coba lagi</Button></section>; }
