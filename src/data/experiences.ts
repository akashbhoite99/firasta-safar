import { photos } from "./images";
import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    slug: "private-dining",
    name: "Private Dining",
    description: "A personal chef cooks regional menus at your villa, from Malvani thalis to Goan seafood.",
    image: { src: photos.privateDining, alt: "Elegantly plated dish on a dining table" },
    icon: "dining",
  },
  {
    slug: "bonfire-nights",
    name: "Bonfire Nights",
    description: "Barbecue, music and stargazing around a crackling fire on the lawn.",
    image: { src: photos.bonfire, alt: "Friends gathered around a bonfire at night" },
    icon: "bonfire",
  },
  {
    slug: "nature-trails",
    name: "Nature Trails",
    description: "Guided walks through coffee estates, forests and monsoon waterfalls.",
    image: { src: photos.forestBridge, alt: "Wooden footbridge leading into a forest" },
    icon: "trail",
  },
  {
    slug: "adventure-activities",
    name: "Adventure Activities",
    description: "Fort treks, kayaking, paragliding and rappelling with certified local guides.",
    image: { src: photos.trek, alt: "Hiker with a backpack on a mountain trail" },
    icon: "adventure",
  },
  {
    slug: "spa-and-wellness",
    name: "Spa & Wellness",
    description: "In-villa massages, sunrise yoga and Ayurvedic therapies to help you unwind.",
    image: { src: photos.spaMassage, alt: "Relaxing massage treatment at a spa" },
    icon: "spa",
  },
  {
    slug: "local-experiences",
    name: "Local Experiences",
    description: "Village walks, pottery and farm-to-table cooking with the people who call it home.",
    image: { src: photos.localRestaurant, alt: "Warmly lit local restaurant interior" },
    icon: "local",
  },
  {
    slug: "celebration-packages",
    name: "Celebration Packages",
    description: "Birthdays, anniversaries and proposals with décor, cake and a planned surprise.",
    image: { src: photos.celebration, alt: "Colourful balloons at a celebration" },
    icon: "celebration",
  },
];
