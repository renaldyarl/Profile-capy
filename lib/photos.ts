// Every photo slot on the site. Drop a file in `public/photos/` and set `src`
// (e.g. "/photos/kios.jpg"); until then the slot shows its caption.
type Photo = {
  src?: string;
  alt: string;
  caption: string;
};

export const photos = {
  // Stand-in until the kiosk photo described in `caption` exists. Change `src`
  // and `alt` together.
  hero: {
    src: "/images/menu/butterscotch-capy.webp",
    alt: "Butterscotch Capy di atas tatakan kayu",
    caption: "nanti: kios dari seberang jalan, sore hari",
  },
} satisfies Record<string, Photo>;
