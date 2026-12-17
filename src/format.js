export const money = n => n.toLocaleString("en-US");

// The catalogue carries a real `discount` rate on some items, so the crossed-out
// price is derived from that rate rather than invented.
export const hasOffer = p => typeof p.discount === "number" && p.discount > 0;
export const listPrice = p => (hasOffer(p) ? Math.round(p.price / (1 - p.discount)) : null);
export const offerPct = p => (hasOffer(p) ? Math.round(p.discount * 100) : 0);
export const installment = p => Math.round(p.price / 3);
