import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductGrid from "@/components/product/ProductGrid";
import { searchProducts } from "@/lib/data/products";

export const metadata = { title: "Search — BWS Buy Wholesale" };

// The header search form submits here with ?q=..., read on the server.
export default async function SearchPage({ searchParams }) {
  const { q = "" } = await searchParams;
  const results = searchProducts(q);

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <h1>{q ? `Results for “${q}”` : "Search"}</h1>
      <p className="page-intro">{results.length} product{results.length === 1 ? "" : "s"} found.</p>
      <form action="/search" className="search-form" role="search" style={{ marginBottom: "1.5rem" }}>
        <label className="sr-only" htmlFor="search-page-input">Search products</label>
        <input id="search-page-input" name="q" type="search" defaultValue={q} placeholder="Try “notebook” or “sweater”" />
        <button type="submit" className="btn btn-primary btn-small">Search</button>
      </form>
      <ProductGrid products={results} />
    </main>
  );
}
