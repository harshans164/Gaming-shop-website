import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "Orbital Arcade | Space-Themed Gaming Accessories",
  description:
    "A commercial space-themed storefront for premium gaming accessories, curated loadouts, and featured gear drops.",
  keywords: [
    "gaming accessories",
    "space themed storefront",
    "gaming mouse",
    "mechanical keyboard",
    "wireless headset",
    "desk setup",
    "esports gear",
    "rgb setup",
  ] as Array<string>,
  authors: {
    name: "Orbital Arcade",
    url: "https://example.com",
  },
} as const;
