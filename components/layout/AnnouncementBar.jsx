import Link from "next/link";
import { announcement } from "@/lib/data/sections";

// Thin promo strip above the header. Copy + links come from data
// (lib/data/sections.js) so a sale can change without touching JSX.
export default function AnnouncementBar() {
  return (
    <div className="announcement">
      <span>{announcement.text}</span>
      {announcement.links.map((link) => (
        <Link key={link.label} href={link.href} className="announcement-link">
          {link.label}
        </Link>
      ))}
    </div>
  );
}
