import Button from "./Button";

// Friendly "nothing here yet" block reused by cart, wishlist and search.
export default function EmptyState({ title, text, actionLabel = "Continue shopping", actionHref = "/shop" }) {
  return (
    <div className="empty-state">
      <p className="empty-symbol" aria-hidden="true">○</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <Button href={actionHref}>{actionLabel}</Button>
    </div>
  );
}
