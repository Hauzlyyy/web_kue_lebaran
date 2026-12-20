"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useState, useEffect, useLayoutEffect, useRef, type ReactNode, type FormEvent } from "react";
import { aliasError, demoProducts, demoQuantity, demoSubtotal, demoCheckout, type DemoItem, type DemoReceipt } from "@/lib/demo-shop";
import { productImage, rupiah, type Product } from "@/lib/products";
import { AtelierHero, AtelierStory } from "./atelier-home";
import { Button } from "./button";
import { Icon } from "./icons";
import { SearchBar, CategoryFilter } from "./catalog-controls";
import { emptyDemo, loadDemo, saveDemo, resetDemo, type SavedDemo, type DemoHistory } from "@/lib/demo-storage";

type DemoState = { items: DemoItem[]; quantity: (id: number, n: number) => void; receipt: DemoReceipt | null; checkout: () => boolean; member: boolean; login: () => void; logout: () => void; wishlist: number[]; wish: (id: number) => void; history: DemoHistory[]; ready: boolean; storageStatus: string; reset: (consent: boolean) => void; toast: string };
const Context = createContext<DemoState | null>(null);
function useDemo() { const value = useContext(Context); if (!value) throw Error("DemoProvider required"); return value; }
export function DemoProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<SavedDemo>(emptyDemo), [member, setMember] = useState(false), [ready, setReady] = useState(false), [storageStatus, setStorageStatus] = useState("loading"), [toast, setToast] = useState(""), [toastVersion, setToastVersion] = useState(0);
  const announce = (message: string) => { setToast(message); setToastVersion(n => n + 1); };
  useEffect(() => { let active = true; let loaded: ReturnType<typeof loadDemo>; try { loaded = loadDemo(window.localStorage); } catch { loaded = { value: emptyDemo(), status: "unavailable" }; } queueMicrotask(() => { if (active) { setSaved(loaded.value); setStorageStatus(loaded.status); setReady(true); } }); return () => { active = false; }; }, []);
  useEffect(() => { if (!ready || storageStatus !== "ready") return; let active = true; let ok = false; try { ok = saveDemo(window.localStorage, saved); } catch { /* memory remains usable */ } if (!ok) queueMicrotask(() => { if (active) setStorageStatus("unavailable"); }); return () => { active = false; }; }, [saved, ready, storageStatus]);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(""), 3000); return () => clearTimeout(id); }, [toast, toastVersion]);
  const value: DemoState = { items: saved.items, receipt: saved.history[0] ?? null, member, wishlist: saved.wishlist, history: saved.history, ready, storageStatus, toast,
    quantity: (id, n) => { if (!ready) return; setSaved(old => ({ ...old, items: demoQuantity(old.items, id, n) })); announce(n ? "Keranjang demo diperbarui." : "Produk dihapus dari keranjang demo."); },
    wish: id => { if (!ready || !demoProducts.some(p => p.id === id)) return; setSaved(old => ({ ...old, wishlist: old.wishlist.includes(id) ? old.wishlist.filter(x => x !== id) : [...old.wishlist, id] })); announce("Wishlist demo diperbarui."); },
    reset: consent => { if (!consent) return; try { resetDemo(window.localStorage, true); } catch { /* only demo memory is cleared */ } setSaved(emptyDemo()); setMember(false); announce("Data demo direset. Data lain tidak disentuh."); if (storageStatus === "corrupt") setStorageStatus("ready"); },
    login: () => setMember(true), logout: () => setMember(false), checkout: () => { if (!ready || !demoCheckout(saved.items)) return false; const reference = "DEMO-" + crypto.randomUUID(); setSaved(old => { const receipt = demoCheckout(old.items); return receipt ? { ...old, items: [], history: [{ ...receipt, reference }, ...old.history].slice(0, 8) } : old; }); return true; } };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
// Only new navigations start at the top. Leave history traversal to the browser.
function useReceiptScroll(path: string) {
  const previous = useRef(path);
  const restoring = useRef<string | null>(null);

  useLayoutEffect(() => {
    function onPopState() {
      restoring.current = window.location.pathname;
    }
    window.addEventListener("popstate", onPopState, true);
    return () => window.removeEventListener("popstate", onPopState, true);
  }, []);

  useLayoutEffect(() => {
    const isNewPage = path !== previous.current && path !== restoring.current;
    previous.current = path;
    restoring.current = null;
    if (isNewPage && !window.location.hash && (path === "/demo/result" || path === "/demo/history")) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [path]);
}

export function DemoShell({ children }: { children: ReactNode }) {
  const { items, member, logout, ready, storageStatus, reset, toast } = useDemo(); const [open, setOpen] = useState(false), [resetOpen, setResetOpen] = useState(false); const path = usePathname();
  useReceiptScroll(path);
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!open) return; const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); menuRef.current?.focus(); } }; window.addEventListener("keydown", escape); return () => window.removeEventListener("keydown", escape); }, [open]);
  const detail = demoProducts.find(p => path === `/demo/products/${p.slug}`);
  const titles: Record<string,string> = {"/demo/products":"Koleksi kue","/demo/cart":"Keranjang","/demo/checkout":"Checkout simulasi","/demo/result":"Hasil simulasi","/demo/wishlist":"Wishlist","/demo/history":"Riwayat demo","/demo/login":"Akun demo","/demo/register":"Registrasi demo","/demo/admin":"Pratinjau admin"};
  const links = [["/", "Beranda"], ["/demo/products", "Koleksi Kue"], ["/demo/wishlist", "Wishlist"], ["/demo/history", "Riwayat demo"], ["/demo/login", member ? "Akun demo" : "Masuk"], ["/demo/admin", "Pratinjau admin"]];
  return <><a href="#main-content" className="skip-link">Lewati ke konten utama</a><div className="announcement">Mode Demo — Tidak ada transaksi atau pembayaran nyata</div><header className="site-header"><div className="container nav-row"><Link href="/" className="brand" onClick={() => setOpen(false)}>DEMO KUE<span>SIMULASI BELANJA KUE</span></Link><nav className="desktop-nav" aria-label="Navigasi demo">{links.map(([href, label]) => <Link href={href} key={href} aria-current={path === href || href === "/demo/products" && path.startsWith("/demo/products/") ? "page" : undefined}>{label}</Link>)}</nav><div className="nav-actions"><Link href="/demo/cart" className="icon-button cart-link" aria-label={`Keranjang demo, ${items.reduce((n, i) => n + i.quantity, 0)} produk`}><Icon name="bag"/>{items.length > 0 && <span className="cart-badge">{items.reduce((n, i) => n + i.quantity, 0)}</span>}</Link><Button ref={menuRef} className="icon-button menu-button" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="demo-menu" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"}/></Button></div></div>{open && <nav id="demo-menu" className="mobile-nav container" aria-label="Navigasi seluler demo">{links.map(([href, label]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}</header><main data-demo-version="cookie-demo-v1" id="main-content" data-demo-ready={ready}>{storageStatus !== "ready" && storageStatus !== "loading" && <div className="container storage-notice" role="status">Penyimpanan demo {storageStatus === "corrupt" ? "tidak valid; tidak ditimpa otomatis" : "tidak tersedia"}. Anda tetap dapat berbelanja dalam memori tab ini.</div>}{path !== "/" && path !== "/demo" && (titles[path] || detail) && <nav className="container breadcrumbs" aria-label="Breadcrumb"><Link href="/">Beranda</Link><span aria-hidden="true">/</span>{detail && <><Link href="/demo/products">Koleksi kue</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{detail?.name ?? titles[path]}</span></nav>}{children}</main>{toast && <div className="demo-toast" role="status" aria-live="polite" aria-atomic="true">{toast}</div>}<footer className="site-footer"><div className="container footer-grid"><div><Link href="/" className="brand">DEMO KUE<span>PORTOFOLIO E-COMMERCE</span></Link><p>Manisnya kue, hangatnya kebersamaan.</p></div><div><h2>Jelajahi demo</h2>{links.map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}</div><div><h2>Simulasi yang aman</h2><p>Harga dan ketersediaan adalah data simulasi. Tidak ada pembayaran, pengiriman, atau pesanan nyata.</p></div><div><h2>Akun demo</h2>{member ? <Button className="text-button" onClick={logout}>Keluar dari demo</Button> : <Link href="/demo/register">Buat akun demo</Link>}<p>Keranjang, wishlist dan maksimal 8 hasil simulasi tersimpan hanya di browser ini.</p><a href="#main-content" className="text-link">Kembali ke atas</a><Button className="text-button" onClick={() => setResetOpen(true)}>Reset data demo</Button>{resetOpen && <div className="reset-panel" role="group" aria-label="Konfirmasi reset demo"><p>Hapus hanya keranjang, wishlist dan riwayat Demo Kue?</p><Button onClick={() => { reset(true); setResetOpen(false); }} className="button button-danger">Ya, reset demo</Button><Button onClick={() => setResetOpen(false)} className="text-button">Batal</Button></div>}</div></div><div className="container"><span className="local-version">SIMULASI BELANJA KUE</span></div></footer></>;
}
function AddDemo({ product }: { product: Product }) {
  const { items, quantity, ready } = useDemo(); const n = items.find(i => i.productId === product.id)?.quantity ?? 0;
  return <Button className="button button-primary" loading={!ready} disabled={!ready || n >= product.stock} aria-label={`Tambah ${product.name} ke keranjang demo`} onClick={() => quantity(product.id, n + 1)}><Icon name="bag" size={18}/>{n >= product.stock ? "Batas simulasi tercapai" : "Tambah ke Keranjang"}</Button>;
}
function Wish({ product }: { product: Product }) {
  const { wishlist, wish, ready } = useDemo(); const selected = wishlist.includes(product.id);
  return <Button type="button" className="wish-button" disabled={!ready} aria-label={`${selected ? "Hapus" : "Simpan"} ${product.name} ${selected ? "dari" : "ke"} wishlist`} aria-pressed={selected} onClick={() => wish(product.id)}><span aria-hidden="true">{selected ? "♥" : "♡"}</span></Button>;
}
function DetailPurchase({ product }: { product: Product }) {
  const { items, quantity, ready } = useDemo(); const [count, setCount] = useState(1);
  const remaining = product.stock - (items.find(i => i.productId === product.id)?.quantity ?? 0);
  return <div className="purchase-panel"><label htmlFor="detail-quantity">Jumlah toples simulasi</label><div className="quantity-control"><Button aria-label="Kurangi jumlah" disabled={count <= 1} onClick={() => setCount(n => n - 1)}>−</Button><input id="detail-quantity" inputMode="numeric" type="number" min={1} max={Math.max(1, remaining)} value={count} onChange={e => setCount(Math.max(1, Math.min(Math.max(1, remaining), Math.trunc(Number(e.target.value)) || 1)))}/><Button aria-label="Tambah jumlah" disabled={count >= remaining} onClick={() => setCount(n => n + 1)}>+</Button></div><div className="card-actions"><Button className="button button-primary" disabled={!ready || count > remaining} onClick={() => quantity(product.id, product.stock - remaining + count)} aria-label={`Tambah ${product.name} ke keranjang demo`}>Tambah ke Keranjang</Button><Wish product={product}/></div><p className="muted">{remaining} toples masih dapat dicoba dalam simulasi.</p></div>;
}
function DemoCard({ product }: { product: Product }) {
  return <article className="product-card"><div className="product-media"><Link className="product-photo" href={`/demo/products/${product.slug}`}><Image src={productImage(product)} alt={product.name} fill sizes="(max-width:359px) 90vw, (max-width:600px) 44vw, (max-width:850px) 30vw, 23vw"/><span className="product-tag">Demo</span></Link><Wish product={product}/></div><div className="product-info"><p className="eyebrow">{product.category}</p><h3><Link href={`/demo/products/${product.slug}`}>{product.name}</Link></h3><p className="product-note">{product.note}</p><p className="product-price">{rupiah(product.price)}</p><div className="card-actions"><AddDemo product={product}/></div></div></article>;
}
function AliasForm({ checkout = false, onValid, children }: {
  checkout?: boolean;
  onValid: () => void;
  children: ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = input.current;
    if (!field) return;
    const message = aliasError(field.value);
    if (message) {
      setError(message);
      field.focus();
      return;
    }
    // Check native constraints (including checkout consent) after the alias.
    if (!event.currentTarget.reportValidity()) return;
    onValid();
  }
  return (
    <form className="form-stack" noValidate onSubmit={submit}>
      <label>
        {checkout ? "Nama penerima simulasi" : "Nama alias demo"}
        <input
          ref={input} name={checkout ? "demoAlias" : "alias"} required autoComplete="off"
          placeholder={checkout ? "Contoh: Tamu Demo" : "Pengunjung Demo"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "demo-alias-error" : checkout ? "demo-alias-hint" : undefined}
          onChange={() => setError("")}
        />
      </label>
      {error && <p id="demo-alias-error" role="alert" style={{ color: "var(--error)" }}>{error}</p>}
      {children}
    </form>
  );
}

function DemoAuth({ register }: { register: boolean }) {
  const { member, login, logout } = useDemo(); const router = useRouter();
  function submit() { login(); router.push("/demo/products"); }
  return <div className="container page-space"><div className="panel form-stack demo-auth"><p className="eyebrow">AKUN SIMULASI</p><h1>{member ? "Anda masuk ke demo" : register ? "Buat akun demo" : "Selamat datang kembali"}</h1><p>Akun ini hanya simulasi lokal, tanpa akun sungguhan. Jangan masukkan password atau identitas pribadi.</p>{member ? <Button className="button button-secondary" onClick={logout}>Keluar dari demo</Button> : <AliasForm key={register ? "register" : "login"} onValid={submit}><Button className="button button-primary">{register ? "Daftar dan coba demo" : "Masuk ke demo"}</Button><Link href={register ? "/demo/login" : "/demo/register"}>{register ? "Sudah punya akun demo? Masuk" : "Belum punya akun? Daftar demo"}</Link></AliasForm>}</div></div>;
}
export function DemoShop() {
  const path = usePathname(), router = useRouter(); const { items, quantity, receipt, checkout, wishlist, history } = useDemo();
  const [search, setSearch] = useState(""), [category, setCategory] = useState("Semua"), [sort, setSort] = useState("featured");
  const total = demoSubtotal(items);
  const resetFilters = () => { setSearch(""); setCategory("Semua"); setSort("featured"); };
  const head = (title: string, description: string) => <div className="page-heading"><p className="eyebrow">MODE DEMO</p><h1>{title}</h1><p className="muted">{description}</p></div>;
  if (path === "/demo/login" || path === "/demo/register") return <DemoAuth register={path.endsWith("register")}/>;
  if (path === "/demo/wishlist") return <section className="container page-space">{head("Pilihan yang Anda simpan", "Wishlist tersimpan hanya di browser ini.")}<div className="product-grid">{demoProducts.filter(p => wishlist.includes(p.id)).map(p => <DemoCard product={p} key={p.id}/>)}</div>{!wishlist.length && <div className="empty-state"><h2>Belum ada favorit.</h2><Link href="/demo/products" className="button button-primary">Temukan rasa favorit</Link></div>}</section>;
  if (path === "/demo/history") return <section className="container page-space">{head("Cerita belanja demo Anda", "Maksimal 8 simulasi terbaru. Ini bukan riwayat transaksi nyata.")}{history.map(h => <article className="panel history-card" key={h.reference}><p className="eyebrow">SIMULASI</p><h2>{rupiah(h.subtotal)}</h2><p>{h.reference}</p>{h.items.map(i => <p key={i.productId}>{demoProducts.find(p => p.id === i.productId)?.name} x {i.quantity}</p>)}</article>)}{!history.length && <p>Belum ada checkout simulasi.</p>}</section>;
  if (path === "/demo/admin") return <div className="container page-space">{head("Pratinjau dashboard", "Dashboard demo hanya baca. Tidak memberi role admin atau akses ke operasi database.")}<div className="dashboard-stats"><div className="panel"><h2>{demoProducts.length} produk demo</h2><p>{new Set(demoProducts.map(p => p.category)).size} kategori. Seluruh koleksi dapat dicoba.</p></div><div className="panel"><h2>Tidak ada transaksi nyata</h2><p>Harga, stok, dan data produk asli tidak diubah.</p></div></div><div className="product-grid">{demoProducts.map(p => <article className="panel" key={p.id}><h2>{p.name}</h2><p>{rupiah(p.price)} · {p.weight}</p><p>Kapasitas simulasi {p.stock} toples</p></article>)}</div></div>;
  if (path === "/demo/result") return <div className="container page-space">{head(receipt ? "Simulasi pesanan selesai" : "Belum ada hasil simulasi", "Tidak ada pesanan berbayar, pengurangan stok, atau proses pengiriman.")}{receipt ? <section className="panel form-stack" data-demo-receipt><span className="success-seal" aria-hidden="true">&#10003;</span><strong>Status: SIMULASI — TIDAK ADA TRANSAKSI ATAU PEMBAYARAN NYATA</strong>{receipt.items.map(i => <p key={i.productId}>{demoProducts.find(p => p.id === i.productId)?.name} × {i.quantity}</p>)}<h2>Total simulasi: {rupiah(receipt.subtotal)}</h2><p>Referensi simulasi: {history[0]?.reference}</p><p>Hasil tersimpan di riwayat simulasi browser ini. Tidak ada order atau payment nyata dibuat.</p></section> : <p>Mulai dari koleksi untuk mencoba alur belanja.</p>}<div className="result-actions"><Link className="button button-primary" href="/demo/products">Kembali ke koleksi</Link><Link className="button button-outline" href="/demo/history">Lihat riwayat simulasi</Link></div></div>;
  if (path === "/demo/cart" || path === "/demo/checkout") {
    const checking = path.endsWith("checkout");
    return <div className="container page-space">{head(checking ? "Checkout simulasi" : "Keranjang demo Anda", "Harga dan kuantitas simulasi. Tanpa ongkir dan pembayaran nyata.")}{!items.length ? <div className="empty-state"><Icon name="bag" size={44}/><h2>Keranjang demo masih kosong</h2><Link className="button button-primary" href="/demo/products">Jelajahi koleksi</Link></div> : <div className="shopping-grid"><div className="cart-list">{items.map(item => { const p = demoProducts.find(p => p.id === item.productId)!; return <article className="cart-item" key={p.id}><Link className="cart-thumb" href={`/demo/products/${p.slug}`}><Image src={productImage(p)} alt={p.name} fill sizes="100px"/></Link><div className="cart-item-info"><h2>{p.name}</h2><p>{rupiah(p.price)} · {p.weight}</p>{!checking && <><div className="quantity-control"><Button aria-label={`Kurangi ${p.name}`} disabled={item.quantity <= 1} onClick={() => quantity(p.id, item.quantity - 1)}>−</Button><output aria-label={`Jumlah ${p.name}`}>{item.quantity}</output><Button aria-label={`Tambah ${p.name}`} disabled={item.quantity >= p.stock} onClick={() => quantity(p.id, item.quantity + 1)}>+</Button></div><Button className="text-button" aria-label={`Hapus ${p.name}`} onClick={() => quantity(p.id, 0)}>Hapus</Button></>}{checking && <p>{item.quantity} toples</p>}</div><strong>{rupiah(p.price * item.quantity)}</strong></article>; })}</div><aside className="order-summary panel form-stack"><h2>Ringkasan simulasi</h2><p>{items.reduce((n, i) => n + i.quantity, 0)} toples</p><h3 data-demo-subtotal>Subtotal: {rupiah(total)}</h3><p>Ongkir: tidak berlaku pada demo.</p><p>Tidak perlu alamat, kartu, atau data pribadi.</p>{checking ? <AliasForm checkout onValid={() => { if (checkout()) router.push("/demo/result"); }}><p className="field-hint" id="demo-alias-hint">Gunakan nama fiktif 2-40 karakter. Nilai ini tidak disimpan atau dikirim.</p><label className="check-row"><input name="demoConsent" type="checkbox" required/> Saya memahami ini hanya simulasi, tanpa pembayaran atau pengiriman.</label><Button aria-label="Selesaikan simulasi" className="button button-primary">Selesaikan simulasi</Button></AliasForm> : <Link className="button button-primary" href="/demo/checkout">Lanjut ke checkout demo</Link>}<Link className="text-link" href="/demo/products">Lanjut belanja</Link></aside></div>}</div>;
  }
  const slug = path.startsWith("/demo/products/") ? path.slice("/demo/products/".length) : null;
  if (slug) { const p = demoProducts.find(p => p.slug === slug); return <div className="container page-space">{p ? <><Link href="/demo/products" className="text-link">← Koleksi demo</Link><div className="demo-detail"><div className="product-photo"><Image src={productImage(p)} alt={p.name} fill sizes="(max-width:760px) 90vw, 45vw" priority/></div><div>{head(p.name, p.description)}<h2>{rupiah(p.price)}</h2><p>{p.weight} · Ketersediaan simulasi {p.stock} toples</p><DetailPurchase key={p.id} product={p}/><p>Gambar ini penanda produk. Semua data hanya untuk simulasi.</p><Link href="/demo/cart" className="text-link">Lihat keranjang demo →</Link></div></div><section className="related-section"><p className="eyebrow">RASA LAIN UNTUK DICOBA</p><h2>Teman satu koleksi.</h2><div className="product-grid">{demoProducts.filter(other => other.category === p.category && other.id !== p.id).slice(0,3).map(other => <DemoCard key={other.id} product={other}/>)}</div></section></> : head("Produk demo tidak ditemukan", "Silakan kembali ke koleksi.")}</div>; }
  const home = path === "/" || path === "/demo";
  const visible = demoProducts.filter(p => (p.name+" "+p.note).toLocaleLowerCase("id").includes(search.trim().toLocaleLowerCase("id")) && (category === "Semua" || p.category === category)).sort((a,b) => sort === "price-asc" ? a.price-b.price : sort === "price-desc" ? b.price-a.price : sort === "name" ? a.name.localeCompare(b.name,"id") : 0);
  return <>{home && <AtelierHero/>}<section className="container page-space collection-section">{head(home ? "Pilihan kue." : "Koleksi kue", "10 contoh kue dengan penanda grafis. Harga, berat, dan jumlah hanya untuk simulasi.")}{home && <div className="home-categories"><CategoryFilter value={category} onChange={setCategory} categories={["Semua", ...new Set(demoProducts.map(p => p.category))]}/></div>}{!home && <><div className="catalog-toolbar"><SearchBar value={search} onChange={setSearch}/><label className="sort-control">Urutkan<select aria-label="Urutkan produk" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Pilihan utama</option><option value="price-asc">Harga terendah</option><option value="price-desc">Harga tertinggi</option><option value="name">Nama A-Z</option></select></label></div><CategoryFilter value={category} onChange={setCategory} categories={["Semua", ...new Set(demoProducts.map(p => p.category))]}/><div className="catalog-result-line"><p className="result-count" aria-live="polite">{visible.length} kue dalam koleksi demo</p>{(search || category !== "Semua" || sort !== "featured") && <Button className="text-button" onClick={resetFilters}>Reset filter</Button>}</div></>}<div className="product-grid">{(home ? visible.slice(0, 4) : visible).map(p => <DemoCard product={p} key={p.id}/>)}</div>{!visible.length && <div className="empty-state" role="status"><h2>Belum menemukan rasa yang cocok?</h2><p>Coba nama kue lain atau tampilkan kembali semua koleksi.</p><Button variant="outline" onClick={resetFilters}>Reset pencarian</Button></div>}</section>{home && <AtelierStory/>}</>;
}
