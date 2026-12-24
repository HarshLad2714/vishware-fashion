const OFFER_START = "2026-12-25";
const OFFER_END = "2026-12-26";
const OFFER_PERCENT = 15;
const TIMEZONE = "Asia/Kolkata";

export function offerDateKey(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function offerActive(date = new Date()) {
  const key = offerDateKey(date);
  return key >= OFFER_START && key <= OFFER_END;
}

export function saleOf(listPrice, date = new Date()) {
  if (listPrice == null || !offerActive(date)) {
    return { price: listPrice, mrp: null, off: 0 };
  }
  return {
    price: Math.round((listPrice * (100 - OFFER_PERCENT)) / 100),
    mrp: listPrice,
    off: OFFER_PERCENT,
  };
}

export function offerPrice(listPrice, date = new Date()) {
  return saleOf(listPrice, date).price;
}
