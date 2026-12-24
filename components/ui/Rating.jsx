// Star rating with an accessible text label — screen readers should
// hear "Rated 4.6 out of 5", not a row of star characters.
export default function Rating({ value, reviews }) {
  if (!value) return null; // no rating in static data yet — show nothing
  const full = Math.round(value);
  return (
    <span className="rating" role="img" aria-label={`Rated ${value} out of 5 from ${reviews} reviews`}>
      <span aria-hidden="true">{"★".repeat(full)}{"☆".repeat(5 - full)}</span>
      <span className="rating-count">({reviews})</span>
    </span>
  );
}
