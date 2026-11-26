import Catalog from "../components/product/Catalog";
import Seo from "../components/common/Seo";
import { formatPrice } from "../utils/formatPrice";
import { saleOf } from "../utils/offer";
import { useOfferNow } from "../utils/offerClock";

export default function Collection() {
  const sale = saleOf(599, useOfferNow());
  const intro = sale.off
    ? `10% off on 27 Nov 2026 only. ${formatPrice(sale.price)} each, was ${formatPrice(sale.mrp)}. The offer ends after 24 hours.`
    : "Oversized tees in black and white, ₹599 each. Pick a size, then send the order on WhatsApp.";
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-28 md:px-12 md:pt-32">
      <Seo
        title="Collection"
        description="Black and white oversized printed tees from Vishwear. Choose a size and send the order on WhatsApp."
        path="/collection"
      />
      <Catalog
        heading="The collection"
        intro={intro}
      />
    </div>
  );
}
