import Breadcrumb from "@/components/ui/Breadcrumb";

// One template for about/faq/shipping/returns/privacy/terms.
// Content comes from lib/data/content.js, so these pages stay 5 lines.
export default function InfoPage({ page }) {
  return (
    <main className="container page-narrow">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: page.title }]} />
      <h1>{page.title}</h1>
      <p className="page-intro">{page.intro}</p>
      {page.sections.map((section) => (
        <section key={section.heading} className="info-section">
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </main>
  );
}
