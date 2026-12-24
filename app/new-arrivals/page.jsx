import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductGrid from "@/components/product/ProductGrid";
import { getNewArrivals } from "@/lib/data/products";

export const metadata = { title: "New arrivals — BWS Buy Wholesale" };

export default function NewArrivalsPage() {
  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "New arrivals" }]} />
      <h1>New arrivals</h1>
      <p className="page-intro">The latest additions, marked “New” in the catalogue data.</p>
      <ProductGrid products={getNewArrivals()} />
    </main>
  );
}
