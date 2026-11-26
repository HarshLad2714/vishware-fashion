import { Link } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";
import Seo from "../components/common/Seo";

export default function Shipping() {
  return (
    <div className="mx-auto max-w-[860px] px-5 pb-20 pt-28 md:px-12 md:pt-32">
      <Seo
        title="Shipping policy"
        description="Shipping charges are extra at Vishwear. Final delivery charges are confirmed on WhatsApp."
        path="/shipping"
      />
      <p className="text-[11px] uppercase tracking-[0.32em] text-burgundy">Atelier</p>
      <h1 className="mt-3 font-serif text-5xl text-wine md:text-7xl">Shipping policy</h1>
      <div className="mt-8 border border-goldsoft bg-[#F6F6F7] px-6 py-8 md:px-10">
        <p className="font-serif text-3xl leading-snug text-wine">Shipping charges extra. Final delivery charges will be confirmed on WhatsApp.</p>
        <p className="mt-6 text-sm leading-relaxed text-charcoal/80 md:text-base">{siteConfig.shippingNote}</p>
      </div>
      <p className="mt-8 text-sm leading-relaxed text-charcoal/70">
        The price on each tee is the piece only. When you send the order, we reply on WhatsApp with the delivery charge for your address before the tee is prepared.
      </p>
      <Link to="/collection" className="mt-8 inline-block text-[11px] uppercase tracking-[0.18em] text-burgundy">
        Back to the collection
      </Link>
    </div>
  );
}
