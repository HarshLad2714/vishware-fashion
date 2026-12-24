import Catalog from "../components/product/Catalog";
import Seo from "../components/common/Seo";
import { saleOf } from "../utils/offer";
import { useOfferNow } from "../utils/offerClock";

export default function Collection() {
  const sale = saleOf(599, useOfferNow());
  const intro = sale.off
    ? "15% off on 25 and 26 Dec 2026. Tees and hoodies, sizes S to XXL. The offer ends after 26 Dec."
    : "Oversized tees from ₹599 and hoodies at ₹999. Pick a size, then send the order on WhatsApp.";
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-28 md:px-12 md:pt-32">
      <Seo
        title="Collection"
        description="Oversized printed tees and hoodies from Vishwear. Choose a size and send the order on WhatsApp."
        path="/collection"
      />
      <Catalog
        heading="The collection"
        intro={intro}
      />
    </div>
  );
}
