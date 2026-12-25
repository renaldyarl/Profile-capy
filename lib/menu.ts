// Drinks and snacks come from the POS app (see lib/menu-api.ts). Only the
// add-ons and recommendations live here. Bracketed values are placeholders
// from the design; replace them with the real menu. An entry stays off the site
// while any of its values is still in brackets.

export type MenuItem = {
  name: string;
  description?: string;
  price: string;
  options?: string;
  /** Full https:// address of a square photo. */
  imageUrl?: string;
  /** Marks a Top Picks item; it gets the "Top picks" note on the Menu page. */
  featured?: boolean;
  /** Other labels from the POS app, e.g. "Baru" or "Tanpa kafein". */
  labels?: string[];
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

const isFilledIn = (value: string) => !/^\[.*\]$/.test(value);

const allAddOns: MenuItem[] = Array.from({ length: 4 }, () => ({
  name: "[Nama tambahan]",
  price: "[+Rp__]",
}));

const allRecommendations = [
  { mood: "Nggak suka pahit", menu: "[MENU]" },
  { mood: "Mau kopi yang kuat", menu: "[MENU]" },
  { mood: "Lagi nggak minum kafein", menu: "[MENU]" },
];

/** Empty while every entry is a placeholder; the "Tambahan" board is then hidden. */
export const addOns = allAddOns.filter(
  (item) => isFilledIn(item.name) && isFilledIn(item.price),
);

/** Empty while every entry is a placeholder; "Bingung pilih?" is then hidden. */
export const recommendations = allRecommendations.filter((rec) => isFilledIn(rec.menu));
