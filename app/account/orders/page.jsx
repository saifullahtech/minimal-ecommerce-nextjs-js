import Breadcrumb from "@/components/ui/Breadcrumb";
import { sampleOrders } from "@/lib/data/content";
import { formatPrice } from "@/lib/utils";

export const metadata = { title: "Your orders — BWS Buy Wholesale" };

export default function OrdersPage() {
  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Account", href: "/account" }, { label: "Orders" }]} />
      <h1>Your orders</h1>
      <p className="page-intro">Sample order history from the static data file.</p>
      <table>
        <thead>
          <tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr>
        </thead>
        <tbody>
          {sampleOrders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.date}</td>
              <td>{order.items}</td>
              <td>{formatPrice(order.total)}</td>
              <td><span className="status">{order.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
