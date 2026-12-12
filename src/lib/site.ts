/**
 * Brand facts — only what @theofficialoutlaw / @outlaw_thedj / dot.cards/amiraoutlaw publish.
 * Payments are taken by the brand after it confirms the order (Cash App / Venmo / Zelle — as today).
 */
export const site = {
  name: "OUTLAW",
  full: "OUTLAW Apparel 1988",
  owner: "Amira Outlaw",
  tagline: "A clothing brand built for the ones who move different.",
  city: "Jersey City, NJ",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100",
  instagram: "theofficialoutlaw",
  djInstagram: "outlaw_thedj",
  email: "outlawapparel.1988@gmail.com",
  djEmail: "officialdjoutlaw@gmail.com",
  phone: "+1 (201) 673-1344",
  phoneRaw: "+12016731344",
  pay: ["Cash App", "Venmo", "Zelle"],
  stockists: [
    {
      name: "The Lux Loft",
      note: "The boutique of real luxury urban wear",
      address: "100 Premium Outlet Drive, Blackwood, NJ 08012",
      ig: "theluxloftfashionhaus",
    },
  ],
} as const;

export const ig = (h: string = site.instagram) => `https://www.instagram.com/${h}/`;
export const igDm = (h: string = site.instagram) => `https://ig.me/m/${h}`;
