import Link from "next/link";

// Consistent section titles: heading left, optional "view all" right.
export default function SectionHeading({ title, href, linkLabel = "View all" }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {href ? <Link href={href} className="text-link">{linkLabel} →</Link> : null}
    </div>
  );
}
