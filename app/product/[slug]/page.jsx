import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Price from "@/components/ui/Price";
import Rating from "@/components/ui/Rating";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductVisual from "@/components/product/ProductVisual";
import ProductActions from "@/components/product/ProductActions";
import ProductGrid from "@/components/product/ProductGrid";
import { products, getProduct, getRelated } from "@/lib/data/products";
import { getCategory } from "@/lib/data/categories";

// One static page per product, generated from the data file.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product ? `${product.name} — BWS Buy Wholesale` : "Product — BWS Buy Wholesale" };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);

  return (
    <main className="container page">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: category.name, href: `/collections/${category.slug}` },
          { label: product.name },
        ]}
      />
      <div className="product-detail">
        <ProductVisual panel={product.panel} label={product.name} image={product.image} large />
        <div>
          <p className="eyebrow">{category.name}</p>
          <h1>{product.name}</h1>
          <Rating value={product.rating} reviews={product.reviews} />
          <Price price={product.price} compareAtPrice={product.compareAtPrice} />
          <p className="product-description">{product.description}</p>
          <ul className="detail-list">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <ProductActions product={product} />
          <p className="page-intro" style={{ marginTop: "1rem" }}>
            Free shipping over $75 · 60-day returns
          </p>
          {product.sourceUrl ? (
            <p className="source-note">
              Static reference data:{" "}
              <a href={product.sourceUrl} target="_blank" rel="noreferrer">source collection</a>
            </p>
          ) : null}
        </div>
      </div>

      <section className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <SectionHeading title="You may also like" href={`/collections/${category.slug}`} />
        <ProductGrid products={getRelated(product)} />
      </section>
    </main>
  );
}
