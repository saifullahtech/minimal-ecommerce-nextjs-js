// Small label on product cards. Gold for New, deep teal for Sale (BWS brand);
// everything else stays neutral so the grid feels calm.
export default function Badge({ children }) {
  if (!children) return null;
  const tone = children === "Sale" ? "badge badge-sale" : "badge";
  return <span className={tone}>{children}</span>;
}
