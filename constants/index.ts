import { FaFacebook, FaTwitch, FaYoutube } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxInstagramLogo,
  RxTwitterLogo,
} from "react-icons/rx";

export const SOCIALS = [
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://instagram.com",
  },
  {
    name: "X",
    icon: RxTwitterLogo,
    link: "https://x.com",
  },
  {
    name: "Discord",
    icon: RxDiscordLogo,
    link: "https://discord.com",
  },
] as const;

export const NAV_LINKS = [
  {
    title: "Gear",
    link: "#gear",
  },
  {
    title: "Viewer",
    link: "#setup-viewer",
  },
  {
    title: "Loadout",
    link: "#loadout",
  },
] as const;

export const LINKS = {
  primaryCta: "#gear",
  secondaryCta: "#setup-viewer",
};

export const SHOP_HIGHLIGHTS = [
  {
    title: "Esports Mice",
    description:
      "Ultra-light chassis, optical precision, and switch latency tuned for ranked sessions.",
    badge: "72g avg weight",
  },
  {
    title: "Mechanical Keyboards",
    description:
      "Hot-swappable decks with deep RGB layers and compact layouts for fast desk setups.",
    badge: "Prebuilt + barebone",
  },
  {
    title: "Immersive Headsets",
    description:
      "Spatial audio, low-noise mics, and plush memory foam built for long-night comms.",
    badge: "Wireless ready",
  },
  {
    title: "Streaming Control",
    description:
      "Mic arms, capture gear, and lighting accessories for creators who want a cleaner battle station.",
    badge: "Creator bundles",
  },
] as const;

export const LOADOUT_FEATURES = [
  {
    title: "Zero-Lag Wireless",
    description:
      "Tournament-grade connections for controllers, mice, and headsets across PC and console.",
  },
  {
    title: "RGB Mission Sync",
    description:
      "Accessory collections designed to look cohesive on camera and across your full desk setup.",
  },
  {
    title: "Fast Dispatch",
    description:
      "Priority packing on every featured drop so your next upgrade gets to your setup quickly.",
  },
] as const;

export const FEATURED_PRODUCTS = [
  {
    title: "Nebula Pro Mouse",
    description:
      "PixArt-grade tracking, friction-cut skates, and a contour shaped for quick flicks and long sessions.",
    image: "/projects/project-1.png",
    price: "$89",
    tag: "Best Seller",
  },
  {
    title: "Orbit 75 Keyboard",
    description:
      "A gasket-mounted 75% board with per-key RGB, pre-lubed switches, and a sound profile built for stream clips.",
    image: "/projects/project-2.png",
    price: "$149",
    tag: "New Drop",
  },
  {
    title: "VoidWave Headset",
    description:
      "Low-latency wireless audio with dual-mode pairing and a broadcast-ready detachable mic.",
    image: "/projects/project-3.png",
    price: "$129",
    tag: "Squad Favorite",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Shop",
    data: [
      {
        name: "Mice",
        link: "#gear",
      },
      {
        name: "Keyboards",
        link: "#gear",
      },
      {
        name: "Headsets",
        link: "#gear",
      },
    ],
  },
  {
    title: "Community",
    data: [
      {
        name: "Twitch",
        icon: FaTwitch,
        link: "https://twitch.tv",
      },
      {
        name: "YouTube",
        icon: FaYoutube,
        link: "https://youtube.com",
      },
      {
        name: "Facebook",
        icon: FaFacebook,
        link: "https://facebook.com",
      },
    ],
  },
  {
    title: "Support",
    data: [
      {
        name: "Shipping Info",
        link: "#loadout",
      },
      {
        name: "Warranty",
        link: "#loadout",
      },
      {
        name: "hello@orbitalarcade.com",
        link: "mailto:hello@orbitalarcade.com",
      },
    ],
  },
] as const;
