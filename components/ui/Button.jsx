import Link from "next/link";
import { cx } from "@/lib/utils";

// One Button for the whole store: renders a <Link> when href is given,
// otherwise a real <button>. Variants keep styling decisions in CSS.
export default function Button({ href, variant = "primary", className, children, ...props }) {
  const classes = cx("btn", `btn-${variant}`, className);
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
