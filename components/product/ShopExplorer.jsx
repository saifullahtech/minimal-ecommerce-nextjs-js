"use client";

// Client-side filtering/sorting over static data. When a real API
// arrives, this component is where server-side filters would plug in.
import { useMemo, useState } from "react";
import { categories } from "@/lib/data/categories";
import ProductGrid from "./ProductGrid";

const sorters = {
  featured: (a, b) => a.id - b.id,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => (b.rating || 0) - (a.rating || 0),
};

export default function ShopExplorer({ products, initialCategory = "all" }) {
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");

  const visible = useMemo(() => {
    const filtered =
      category === "all" ? products : products.filter((p) => p.category === category);
    return [...filtered].sort(sorters[sort]);
  }, [products, category, sort]);

  return (
    <>
      <div className="toolbar">
        <div className="chip-row" role="group" aria-label="Filter by category">
          <button type="button" className={category === "all" ? "chip chip-active" : "chip"} onClick={() => setCategory("all")}>
            All
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              className={category === item.slug ? "chip chip-active" : "chip"}
              onClick={() => setCategory(item.slug)}
              aria-pressed={category === item.slug}
            >
              {item.name}
            </button>
          ))}
        </div>
        <label className="sort-label">
          Sort
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>
      <p className="result-count" aria-live="polite">{visible.length} products</p>
      <ProductGrid products={visible} />
    </>
  );
}
