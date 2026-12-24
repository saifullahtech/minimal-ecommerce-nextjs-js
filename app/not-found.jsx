import EmptyState from "@/components/ui/EmptyState";

// Next.js renders this automatically for unknown URLs.
export default function NotFound() {
  return (
    <main className="container page">
      <EmptyState
        title="Page not found"
        text="The page you are looking for may have moved. Try the shop instead."
        actionLabel="Go to shop"
        actionHref="/shop"
      />
    </main>
  );
}
