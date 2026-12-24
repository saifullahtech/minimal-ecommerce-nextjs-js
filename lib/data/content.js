// Info-page copy + sample orders, written originally for this demo
// store. Homepage sections live in sections.js, menu in navigation.js.
// Keeping copy as data means info pages are tiny templates.
export const infoPages = {
  about: {
    title: "About BWS Buy Wholesale",
    intro: "BWS Buy Wholesale brings everyday goods at honest wholesale prices — simple products, fair deals, no fuss.",
    sections: [
      { heading: "Our idea", body: "Good design is quiet. We start with how a thing is used, remove everything that does not help, and make what remains well." },
      { heading: "Materials", body: "Natural fibres, recycled inputs and finishes chosen to age gracefully rather than look new for a week." },
      { heading: "This demo store", body: "This site is a front-end template with static sample data. Replace the data files with your own catalogue to make it yours." },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    intro: "Quick answers about ordering, shipping and returns.",
    sections: [
      { heading: "How long does delivery take?", body: "Standard delivery takes 3–5 business days. Orders over $75 ship free; otherwise shipping is $6.95." },
      { heading: "Can I change my order?", body: "Contact us within 12 hours of ordering and we will do our best to update it before dispatch." },
      { heading: "Do you ship internationally?", body: "This demo store ships within the country only. Add your regions in the checkout when you connect a backend." },
      { heading: "How do gift orders work?", body: "Add a gift message at checkout and we will include a handwritten-style card, with no prices shown." },
    ],
  },
  shipping: {
    title: "Shipping & delivery",
    intro: "Plain, predictable delivery — no surprises at checkout.",
    sections: [
      { heading: "Standard delivery", body: "3–5 business days, $6.95, free on orders over $75." },
      { heading: "Express delivery", body: "1–2 business days, $14.95, for orders placed before 2 pm." },
      { heading: "Tracking", body: "You will receive a tracking link by email as soon as your order leaves our warehouse." },
    ],
  },
  returns: {
    title: "Returns & exchanges",
    intro: "Changed your mind? Returning something should be as calm as buying it.",
    sections: [
      { heading: "60-day returns", body: "Unused items can be returned within 60 days for a full refund to the original payment method." },
      { heading: "How to return", body: "Use the prepaid label in your parcel, drop it at any carrier point, and keep the receipt until your refund lands." },
      { heading: "Exchanges", body: "The fastest exchange is a return plus a new order, so the size you want is reserved right away." },
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro: "A short, readable summary. Replace with your reviewed legal text before launch.",
    sections: [
      { heading: "What we collect", body: "Only the details needed to fulfil orders and answer messages: name, address, email and order history." },
      { heading: "What we never do", body: "We do not sell personal data, and we do not use dark patterns to obtain consent." },
      { heading: "Your choices", body: "You can request a copy or deletion of your data at any time from the contact page." },
    ],
  },
  terms: {
    title: "Terms of service",
    intro: "The basic agreement for using this store. Replace with reviewed legal text before launch.",
    sections: [
      { heading: "Orders", body: "An order is confirmed when you receive the confirmation email. Prices include tax where applicable." },
      { heading: "Product information", body: "We describe products as accurately as we can; small colour differences on screen are normal." },
      { heading: "Liability", body: "Nothing in these terms limits rights you have under consumer law." },
    ],
  },
};

export const sampleOrders = [
  { id: "ORD-1042", date: "Dec 12, 2026", items: 3, total: 128.7, status: "Delivered" },
  { id: "ORD-1031", date: "Nov 28, 2026", items: 1, total: 54.9, status: "Delivered" },
  { id: "ORD-1017", date: "Nov 03, 2026", items: 5, total: 96.5, status: "Delivered" },
];
