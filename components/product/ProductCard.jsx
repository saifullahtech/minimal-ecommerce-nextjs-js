"use client";

// The single most reused component in the store: home, shop, search,
// wishlist, collections and related products all render this card.
// It is a client component only because of the cart/wishlist buttons.
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Price from "@/components/ui/Price";
import Rating from "@/components/ui/Rating";
import Icon from "@/components/ui/Icon";
import ProductVisual from "./ProductVisual";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { slugs, toggle } = useWishlist();
  const wished = slugs.includes(product.slug);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <ProductVisual panel={product.panel} label={product.name} image={product.image} />
        </Link>
        <Badge>{product.badge}</Badge>
        <button
          type="button"
          className={wished ? "wish-btn wish-btn-active" : "wish-btn"}
          onClick={() => toggle(product.slug)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Icon name="heart" size={19} filled={wished} />
        </button>
      </div>
      <div className="product-card-body">
        <p className="product-card-category">{product.category.replace("-", " ")}</p>
        <h3>
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <Rating value={product.rating} reviews={product.reviews} />
        <Price price={product.price} compareAtPrice={product.compareAtPrice} />
        <button type="button" className="btn btn-outline btn-small" onClick={() => addItem(product.slug)}>
          Add to cart
        </button>
      </div>
    </article>
  );
}
