"use client";
import { Icon } from "./icons";
import { Button } from "./button";
export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <div className="search-bar"><Icon name="search"/><label htmlFor="product-search" className="sr-only">Cari nama kue</label><input id="product-search" type="search" placeholder="Cari rasa favorit Anda…" value={value} onChange={e => onChange(e.target.value)}/>{value && <Button className="icon-button search-clear" aria-label="Hapus pencarian" onClick={() => onChange("")}><Icon name="close" size={16}/></Button>}</div>;
}
export function CategoryFilter({ value, onChange, categories }: { value: string; onChange: (value: string) => void; categories: string[] }) {
  return <div className="category-filter" role="group" aria-label="Kategori kue">{categories.map(c => <Button key={c} className={c === value ? "filter active" : "filter"} aria-pressed={c === value} onClick={() => onChange(c)}>{c}</Button>)}</div>;
}
