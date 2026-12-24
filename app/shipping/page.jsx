import InfoPage from "@/components/sections/InfoPage";
import { infoPages } from "@/lib/data/content";

// Content lives in lib/data/content.js; this file only picks the entry.
export const metadata = { title: infoPages.shipping.title + " — BWS Buy Wholesale" };

export default function Page() {
  return <InfoPage page={infoPages.shipping} />;
}
