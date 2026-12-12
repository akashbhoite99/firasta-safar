import { photos } from "./images";
import type { Destination } from "./types";

export const destinations: Destination[] = [
  {
    slug: "lonavala",
    name: "Lonavala",
    state: "Maharashtra",
    tagline: "Monsoon waterfalls and misty Sahyadri ridges",
    description:
      "A short drive from Mumbai and Pune, Lonavala is where the Western Ghats turn green and every valley fills with waterfalls in the rains.",
    image: { src: photos.waterfall, alt: "Waterfall in a lush green gorge" },
    featured: true,
  },
  {
    slug: "pawna-lake",
    name: "Pawna Lake",
    state: "Maharashtra",
    tagline: "Lakeside mornings beneath Tikona fort",
    description:
      "A quiet reservoir ringed by the forts of Tikona, Tung and Lohagad, made for slow mornings by the water and starry nights by the fire.",
    image: { src: photos.lakeJetty, alt: "Wooden jetty on a calm lake at dawn" },
    featured: true,
  },
  {
    slug: "alibaug",
    name: "Alibaug",
    state: "Maharashtra",
    tagline: "Coconut groves and quiet Konkan beaches",
    description:
      "A ferry ride across the harbour from Mumbai, Alibaug trades city noise for palm-shaded villas and long, unhurried beaches.",
    image: { src: photos.palmBeach, alt: "Palm tree leaning over a quiet sandy beach" },
    featured: true,
  },
  {
    slug: "goa",
    name: "Goa",
    state: "Goa",
    tagline: "Sunsets, susegad and Portuguese-era villas",
    description:
      "From the shacks of Morjim to the quiet lanes of Assagao, Goa pairs golden beaches with heritage homes and a relaxed way of life.",
    image: { src: photos.goaBeach, alt: "Wide golden beach lined with palm trees in Goa" },
    featured: true,
  },
  {
    slug: "mahabaleshwar",
    name: "Mahabaleshwar",
    state: "Maharashtra",
    tagline: "Strawberry farms and valley viewpoints",
    description:
      "The Sahyadri's favourite hill station, with cool air, strawberry fields and sunset points that look out over endless valleys.",
    image: { src: photos.mistyHills, alt: "Sunrise over layered green hills" },
    featured: true,
  },
  {
    slug: "panchgani",
    name: "Panchgani",
    state: "Maharashtra",
    tagline: "Tableland plateaus above the Krishna valley",
    description:
      "Colonial-era bungalows, the vast Tableland plateau and sweeping views of the Krishna valley make Panchgani a calm escape.",
    image: { src: photos.greenValley, alt: "Deep green valley between mountain slopes" },
    featured: true,
  },
  {
    slug: "coorg",
    name: "Coorg",
    state: "Karnataka",
    tagline: "Coffee estates in the misty Western Ghats",
    description:
      "Wake up to the scent of coffee blossoms, walk shaded estate trails and end the day with Kodava cuisine on a plantation verandah.",
    image: { src: photos.forest, alt: "Sunlight streaming through a dense green forest" },
    featured: true,
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    tagline: "Lake palaces and royal Mewar heritage",
    description:
      "The city of lakes, where havelis line Lake Pichola and the Aravalli hills glow at sunset.",
    image: { src: photos.rajasthanFort, alt: "Sandstone fort walls in Rajasthan" },
    featured: true,
  },
  {
    slug: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    tagline: "Snow peaks, pine forests and the Beas river",
    description:
      "Cedar forests, apple orchards and snow-capped Himalayan peaks make Manali India's classic mountain escape.",
    image: { src: photos.snowPeaks, alt: "Snow-covered Himalayan peaks" },
    featured: true,
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    tagline: "The Pink City's palaces and bazaars",
    description:
      "Rose-pink facades, hilltop forts and colourful bazaars bring Rajasthan's royal past to life in Jaipur.",
    image: { src: photos.hawaMahal, alt: "Pink sandstone facade of the Hawa Mahal in Jaipur" },
    featured: true,
  },
];
