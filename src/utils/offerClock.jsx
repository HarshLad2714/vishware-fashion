import { createContext, useContext, useEffect, useState } from "react";

const OfferNow = createContext(null);

export function OfferClock({ children }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return <OfferNow.Provider value={now}>{children}</OfferNow.Provider>;
}

export function useOfferNow() {
  return useContext(OfferNow) || new Date();
}
