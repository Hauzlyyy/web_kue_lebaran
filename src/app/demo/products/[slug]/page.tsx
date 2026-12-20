import { demoProducts } from "@/lib/demo-shop";
export const dynamicParams = false;
export function generateStaticParams(){return demoProducts.map(p=>({slug:p.slug}));}
export default function Page(){return null;}
