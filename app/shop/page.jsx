import Breadcrumb from "@/components/ui/Breadcrumb";
import ShopExplorer from "@/components/product/ShopExplorer";
import { products } from "@/lib/data/products";

export const metadata = { title: "Shop all — BWS Buy Wholesale" };

// Server page passes static data into the client explorer, which owns
// filter/sort state. Data fetching stays on the server side.
export default function ShopPage() {
  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <h1>Shop all</h1>
      <p className="page-intro">Everything, in one calm grid. Filter by category or sort by price.</p>
      <ShopExplorer products={products} />
    </main>
  );
}
