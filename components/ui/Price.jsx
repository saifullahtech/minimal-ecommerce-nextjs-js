import { formatPrice } from "@/lib/utils";

// Price display is a component because the "was / now" rule repeats
// on cards, detail pages, cart and checkout.
export default function Price({ price, compareAtPrice }) {
  return (
    <span className="price">
      <span className={compareAtPrice ? "price-now price-sale" : "price-now"}>
        {formatPrice(price)}
      </span>
      {compareAtPrice ? (
        <s className="price-was" aria-label={`was ${formatPrice(compareAtPrice)}`}>
          {formatPrice(compareAtPrice)}
        </s>
      ) : null}
    </span>
  );
}
