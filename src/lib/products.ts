export type Product = {
    sample?: boolean;
    id: number;
    slug: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    weight: string;
    description: string;
    note: string;
};
// Data simulasi. Tidak ada foto atau informasi penjualan asli.
export const products: Product[] = [
    { id: 1, slug: "nastar", name: "Nastar", category: "Klasik Lebaran", price: 85000, stock: 24, weight: "500 g", description: "Kue bulat isi selai nanas dengan lapisan kuning telur.", note: "Nanas · lembut" },
    { id: 2, slug: "kastengel", name: "Kastengel", category: "Klasik Lebaran", price: 95000, stock: 18, weight: "500 g", description: "Stik kue keju dengan taburan keju parut.", note: "Keju · renyah" },
    { id: 3, slug: "putri-salju", name: "Putri Salju", category: "Klasik Lebaran", price: 80000, stock: 20, weight: "500 g", description: "Kue berbentuk bulan sabit dengan taburan gula halus.", note: "Gula halus · lembut" },
    { id: 4, slug: "sagu-keju", name: "Sagu Keju", category: "Klasik Lebaran", price: 85000, stock: 16, weight: "500 g", description: "Kue sagu bertekstur ringan dengan parutan keju.", note: "Sagu · keju" },
    { id: 5, slug: "semprit-susu", name: "Semprit Susu", category: "Favorit Keluarga", price: 65000, stock: 25, weight: "500 g", description: "Kue semprit dengan susu dan aroma vanila.", note: "Susu · vanila" },
    { id: 6, slug: "lidah-kucing", name: "Lidah Kucing", category: "Favorit Keluarga", price: 70000, stock: 12, weight: "350 g", description: "Kue pipih dan tipis dengan pinggiran yang renyah.", note: "Tipis · renyah" },
    { id: 7, slug: "kacang-jadul", name: "Kacang Jadul", category: "Favorit Keluarga", price: 65000, stock: 15, weight: "500 g", description: "Kue panggang berbahan kacang tanah yang dihaluskan.", note: "Kacang tanah · gurih" },
    { id: 8, slug: "coklat-chip", name: "Coklat Chip", category: "Serba Cokelat", price: 75000, stock: 22, weight: "400 g", description: "Kukis dengan potongan cokelat di dalam adonan.", note: "Cokelat · renyah" },
    { id: 9, slug: "choco-crunch", name: "Choco Crunch", category: "Serba Cokelat", price: 75000, stock: 0, weight: "400 g", description: "Kukis cokelat dengan butiran sereal renyah.", note: "Sereal · cokelat" },
    { id: 10, slug: "brownies-mini", name: "Brownies Mini", category: "Serba Cokelat", price: 90000, stock: 10, weight: "400 g", description: "Brownies cokelat dalam potongan kecil.", note: "Kakao · lembut" },
];
export const rupiah = (value: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
export const productImage = (product: Product) => `/media/${product.slug}.svg`;
