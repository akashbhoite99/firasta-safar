import { photos } from "./images";
import type { Collection } from "./types";

export const collections: Collection[] = [
  {
    slug: "luxury-escapes",
    name: "Luxury Escapes",
    tagline: "Indulgent stays with every detail handled",
    description:
      "Statement villas and resorts with private staff, chef-cooked meals and views worth the journey.",
    image: { src: photos.cliffInfinityPool, alt: "Infinity pool on a cliff overlooking the sea" },
    accent: "sunshine",
  },
  {
    slug: "private-pool-villas",
    name: "Private Pool Villas",
    tagline: "Your own pool, no one else's schedule",
    description: "Villas with a private pool for lazy afternoons and late-night swims.",
    image: { src: photos.resortPoolLoungers, alt: "Private pool with sun loungers" },
    accent: "ocean",
  },
  {
    slug: "romantic-getaways",
    name: "Romantic Getaways",
    tagline: "Secluded stays for two",
    description: "Intimate hideaways with candle-lit dinners, sunset decks and total privacy.",
    image: { src: photos.seaViewDeck, alt: "Wooden deck with loungers facing the sea" },
    accent: "adventure",
  },
  {
    slug: "family-retreats",
    name: "Family Retreats",
    tagline: "Space for everyone, from grandparents to toddlers",
    description: "Large homes with lawns, games and caretakers who make family holidays easy.",
    image: { src: photos.familySunset, alt: "Family silhouetted against a sunset sky" },
    accent: "nature",
  },
  {
    slug: "lakeside-stays",
    name: "Lakeside Stays",
    tagline: "Wake up to still water and birdsong",
    description: "Cottages and villas on the water's edge, from Pawna to Pichola.",
    image: { src: photos.mountainLake, alt: "Turquoise lake surrounded by mountains" },
    accent: "ocean",
  },
  {
    slug: "mountain-hideaways",
    name: "Mountain Hideaways",
    tagline: "Cool air and valley views",
    description: "Hilltop retreats in the Sahyadris and Western Ghats, above the clouds in the monsoon.",
    image: { src: photos.aboveTheClouds, alt: "Mountain peaks rising above the clouds" },
    accent: "nature",
  },
  {
    slug: "pet-friendly-stays",
    name: "Pet-Friendly Stays",
    tagline: "Bring the whole family, paws included",
    description: "Homes with gardens and hosts who welcome your four-legged companions.",
    image: { src: photos.dogs, alt: "Two happy dogs on a sunny path" },
    accent: "sunshine",
  },
  {
    slug: "group-getaways",
    name: "Group Getaways",
    tagline: "Big homes for big celebrations",
    description: "Villas that sleep 12 or more, with pools, party lawns and room to gather.",
    image: { src: photos.friendsGroup, alt: "Group of friends sitting together outdoors" },
    accent: "adventure",
  },
];
