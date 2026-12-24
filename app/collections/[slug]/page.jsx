import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductGrid from "@/components/product/ProductGrid";
import ProductVisual from "@/components/product/ProductVisual";
import { categories, getCategory } from "@/lib/data/categories";
import { getByCategory } from "@/lib/data/products";

// Pre-render one static page per category at build time (fast + SEO).
export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  return { title: category ? `${category.name} — BWS Buy Wholesale` : "Collection — BWS Buy Wholesale" };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.name }]} />
      <h1>{category.name}</h1>
      <p className="page-intro">{category.tagline}.</p>
      {/* Category banner photo (data-driven; placeholder panel if null). */}
      <div className="collection-banner">
        <ProductVisual panel={category.panel} label={category.name} image={category.image} wide />
      </div>
      {category.subcategories ? (
        <div className="chip-row" style={{ marginBottom: "1.25rem" }}>
          {category.subcategories.map((sub) => (
            <span key={sub} className="chip chip-static">{sub}</span>
          ))}
        </div>
      ) : null}
      <ProductGrid products={getByCategory(slug)} />
    </main>
  );
}
