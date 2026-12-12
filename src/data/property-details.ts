import type { PropertyDetails, Room } from "./types";

/**
 * SAMPLE detail content for each stay: rooms, hosts, house rules and nearby places.
 * Hosts are fictional and travel times are approximate. Replace with owner-supplied details.
 */

const room = (name: string, beds: string, features: string[], bathroom: Room["bathroom"] = "Attached"): Room => ({
  name,
  beds,
  bathroom,
  features,
});

const standardRules = ["No smoking indoors", "No loud music after 10 pm", "No parties or events without prior approval"];

export const propertyDetails: PropertyDetails[] = [
  {
    propertyId: "prop-001",
    rooms: [
      room("Master suite", "King bed", ["Air conditioning", "Valley-facing glass wall", "Walk-in wardrobe"]),
      room("Pool bedroom", "King bed", ["Air conditioning", "Opens onto the pool deck"]),
      room("Garden bedroom", "Queen bed", ["Air conditioning", "Garden view"]),
      room("Twin room", "Two single beds", ["Air conditioning", "Study desk"]),
      room("Loft room", "Queen bed and a sofa bed", ["Air conditioning", "Skylight"]),
    ],
    host: {
      name: "Rohan Deshpande",
      role: "Owner",
      languages: ["English", "Hindi", "Marathi"],
      hostingSince: 2021,
      about: "Rohan designed the villa as a monsoon retreat for his family and now shares it with guests. His caretaker and cook live on site.",
    },
    houseRules: [...standardRules, "Pool open 7 am to 9 pm", "Pets not allowed"],
    nearby: [
      { name: "Tiger's Leap viewpoint", distance: "About 20 minutes by car" },
      { name: "Bhushi Dam", distance: "About 15 minutes by car" },
      { name: "Lonavala market", distance: "About 10 minutes by car" },
    ],
    faqs: [
      { question: "Can the cook prepare meals for our group?", answer: "Yes, the cook can prepare home-style meals on request. Ask us for the menu and charges." },
    ],
  },
  {
    propertyId: "prop-002",
    rooms: [
      room("Master bedroom", "King bed", ["Air conditioning", "Balcony"]),
      room("Hill-view bedroom", "Queen bed", ["Air conditioning", "Hill view"]),
      room("Family room", "Queen bed and a single bed", ["Air conditioning"]),
      room("Garden room", "Two single beds", ["Air conditioning", "Garden access"]),
    ],
    host: {
      name: "Meera Kulkarni",
      role: "Owner",
      languages: ["English", "Hindi", "Marathi"],
      hostingSince: 2020,
      about: "Meera restored this 1970s bungalow and loves welcoming families and their dogs.",
    },
    houseRules: [...standardRules, "Pets welcome; please keep them off the beds"],
    nearby: [
      { name: "Rajmachi Point", distance: "About 10 minutes by car" },
      { name: "Khandala ghat viewpoints", distance: "About 5 minutes by car" },
      { name: "Karla Caves", distance: "About 25 minutes by car" },
    ],
    faqs: [
      { question: "Is the garden fenced for dogs?", answer: "Yes, the garden is fully fenced." },
    ],
  },
  {
    propertyId: "prop-003",
    rooms: [
      room("Lake room", "Queen bed", ["Lake view", "Private sit-out"]),
      room("Loft room", "Queen bed", ["Wooden ceiling", "Reading nook"]),
    ],
    host: {
      name: "Sunil Pawar",
      role: "Caretaker",
      languages: ["Hindi", "Marathi"],
      hostingSince: 2022,
      about: "Sunil grew up in Thakursai and cooks breakfast for guests every morning.",
    },
    houseRules: [...standardRules, "Bonfire until 11 pm", "Life jackets must be worn while kayaking"],
    nearby: [
      { name: "Tikona fort trailhead", distance: "About 15 minutes by car" },
      { name: "Lohagad fort", distance: "About 40 minutes by car" },
      { name: "Pawna Dam", distance: "About 20 minutes by car" },
    ],
    faqs: [
      { question: "Are kayaks included?", answer: "Kayaks are available at the cottage. Ask us about timings and any charges." },
    ],
  },
  {
    propertyId: "prop-004",
    rooms: [
      room("Lake suite", "King bed", ["Lake view", "Air cooler"]),
      room("Orchard room", "Queen bed", ["Garden view"]),
      room("Bunk room", "Two bunk beds", ["Sleeps four"], "Shared"),
      room("Family room", "King bed and a single bed", ["Air cooler"]),
      room("Courtyard room", "Queen bed", ["Courtyard access"]),
    ],
    host: {
      name: "Amit Shinde",
      role: "Owner",
      languages: ["English", "Hindi", "Marathi"],
      hostingSince: 2019,
      about: "Amit runs the farmhouse with his family and grows most of the vegetables served here.",
    },
    houseRules: [...standardRules, "Pets welcome", "Music outdoors until 10 pm"],
    nearby: [
      { name: "Pawna Lake shore", distance: "A short walk" },
      { name: "Tung fort", distance: "About 30 minutes by car" },
      { name: "Lonavala", distance: "About 45 minutes by car" },
    ],
    faqs: [
      { question: "Can we bring a large group for a celebration?", answer: "The farmhouse sleeps up to 16. For events, ask us first so we can confirm what's possible." },
    ],
  },
  {
    propertyId: "prop-005",
    rooms: [
      room("Sea-breeze master", "King bed", ["Air conditioning", "Balcony"]),
      room("Pool room", "Queen bed", ["Air conditioning", "Pool view"]),
      room("Palm room", "Queen bed", ["Air conditioning"]),
      room("Kids' room", "Two single beds", ["Air conditioning"]),
    ],
    host: {
      name: "Nisha Patil",
      role: "Owner",
      languages: ["English", "Hindi", "Marathi"],
      hostingSince: 2021,
      about: "Nisha's family has lived in Kihim for three generations. The seafood chef is a neighbour.",
    },
    houseRules: [...standardRules, "Pool open 7 am to 9 pm", "Pets not allowed"],
    nearby: [
      { name: "Kihim Beach", distance: "A short walk" },
      { name: "Alibaug Beach and Kolaba Fort", distance: "About 20 minutes by car" },
      { name: "Mandwa jetty", distance: "About 20 minutes by car" },
    ],
    faqs: [],
  },
  {
    propertyId: "prop-006",
    rooms: [
      room("Grove suite", "King bed", ["Air conditioning", "Garden view"]),
      room("Pool room", "King bed", ["Air conditioning", "Pool access"]),
      room("Mango room", "Queen bed", ["Air conditioning"]),
      room("Twin room", "Two single beds", ["Air conditioning"]),
      room("Family room", "Queen bed and two single beds", ["Air conditioning"]),
      room("Attic room", "Two single beds", ["Air conditioning"], "Shared"),
    ],
    host: {
      name: "Farhan Shaikh",
      role: "Owner",
      languages: ["English", "Hindi", "Marathi"],
      hostingSince: 2020,
      about: "Farhan bought the coconut grove as a weekend escape and turned it into a home for big family gatherings.",
    },
    houseRules: [...standardRules, "Pets welcome", "Pool open 7 am to 9 pm"],
    nearby: [
      { name: "Nagaon Beach", distance: "About 5 minutes by car" },
      { name: "Revdanda fort", distance: "About 20 minutes by car" },
      { name: "Alibaug town", distance: "About 15 minutes by car" },
    ],
    faqs: [],
  },
  {
    propertyId: "prop-007",
    rooms: [
      room("Azul suite", "King bed", ["Air conditioning", "Four-poster bed", "Balcony"]),
      room("Courtyard room", "King bed", ["Air conditioning", "Courtyard view"]),
      room("Garden room", "Queen bed", ["Air conditioning"]),
      room("Studio room", "Queen bed", ["Air conditioning", "Writing desk"]),
    ],
    host: {
      name: "Clara D'Souza",
      role: "Owner",
      languages: ["English", "Hindi", "Konkani"],
      hostingSince: 2018,
      about: "Clara restored this Portuguese-era home in Assagao and fills it with work by local artists.",
    },
    houseRules: [...standardRules, "Pets not allowed", "Quiet hours from 10 pm"],
    nearby: [
      { name: "Anjuna Beach", distance: "About 15 minutes by car" },
      { name: "Vagator Beach and Chapora Fort", distance: "About 20 minutes by car" },
      { name: "Mapusa market", distance: "About 15 minutes by car" },
    ],
    faqs: [],
  },
  {
    propertyId: "prop-008",
    rooms: [room("Ocean suite", "King bed and a sofa bed", ["Air conditioning", "Private deck", "Rain shower"])],
    host: {
      name: "Resort team",
      role: "Boutique resort",
      languages: ["English", "Hindi", "Konkani"],
      hostingSince: 2022,
      about: "A small team runs the resort's twelve suites, restaurant and spa.",
    },
    houseRules: ["No smoking indoors", "Quiet hours from 10 pm", "Pool towels provided at the pool"],
    nearby: [
      { name: "Morjim Beach", distance: "A short walk" },
      { name: "Ashwem Beach", distance: "About 10 minutes by car" },
      { name: "Chapora Fort", distance: "About 25 minutes by car" },
    ],
    faqs: [],
    checkInTime: "1 pm",
  },
  {
    propertyId: "prop-009",
    rooms: [
      room("Ridge room", "King bed", ["Valley view", "Fireplace"]),
      room("Strawberry room", "Queen bed", ["Garden view"]),
      room("Bunk room", "Two bunk beds", ["Sleeps four"]),
    ],
    host: {
      name: "Prakash Jadhav",
      role: "Caretaker",
      languages: ["Hindi", "Marathi"],
      hostingSince: 2021,
      about: "Prakash looks after the retreat and its strawberry patch, and cooks Maharashtrian meals on request.",
    },
    houseRules: [...standardRules, "Bonfire until 11 pm", "Pets not allowed"],
    nearby: [
      { name: "Mapro Garden", distance: "About 5 minutes by car" },
      { name: "Venna Lake", distance: "About 15 minutes by car" },
      { name: "Arthur's Seat", distance: "About 30 minutes by car" },
    ],
    faqs: [],
  },
  {
    propertyId: "prop-010",
    rooms: [
      room("Tableland suite", "King bed", ["Air conditioning", "Valley view"]),
      room("Sunrise room", "King bed", ["Air conditioning", "East-facing balcony"]),
      room("Garden room", "Queen bed", ["Air conditioning"]),
      room("Twin room", "Two single beds", ["Air conditioning"]),
      room("Games-floor room", "Queen bed", ["Air conditioning", "Next to the games room"]),
    ],
    host: {
      name: "Anil Mehta",
      role: "Owner",
      languages: ["English", "Hindi", "Gujarati"],
      hostingSince: 2019,
      about: "Anil built the villa for family reunions and keeps a well-stocked games room for rainy days.",
    },
    houseRules: [...standardRules, "Pets not allowed"],
    nearby: [
      { name: "Sydney Point", distance: "A short walk" },
      { name: "Tableland plateau", distance: "About 10 minutes by car" },
      { name: "Mahabaleshwar", distance: "About 40 minutes by car" },
    ],
    faqs: [],
  },
  {
    propertyId: "prop-011",
    rooms: [room("Jharokha suite", "King bed", ["Air conditioning", "Lake-facing window seat"])],
    host: {
      name: "Haveli team",
      role: "Boutique hotel",
      languages: ["English", "Hindi", "Mewari"],
      hostingSince: 2020,
      about: "A family-run team looks after the haveli's suites, rooftop restaurant and heritage walks.",
    },
    houseRules: ["No smoking indoors", "Quiet hours from 10 pm", "Rooftop pool open 8 am to 8 pm"],
    nearby: [
      { name: "City Palace", distance: "About 10 minutes on foot" },
      { name: "Jagdish Temple", distance: "About 5 minutes on foot" },
      { name: "Bagore Ki Haveli", distance: "About 5 minutes on foot" },
    ],
    faqs: [],
    checkInTime: "1 pm",
  },
  {
    propertyId: "prop-012",
    rooms: [
      room("Aravalli suite", "King bed", ["Air conditioning", "Hill view", "Terrace access"]),
      room("Pool room", "Queen bed", ["Air conditioning", "Pool view"]),
      room("Courtyard room", "Queen bed", ["Air conditioning"]),
    ],
    host: {
      name: "Devendra Singh Rathore",
      role: "Owner",
      languages: ["English", "Hindi"],
      hostingSince: 2022,
      about: "Devendra designed the villa around its pool and terrace, facing the Aravalli hills.",
    },
    houseRules: [...standardRules, "Pets not allowed", "Pool open 7 am to 9 pm"],
    nearby: [
      { name: "Badi Lake", distance: "About 5 minutes by car" },
      { name: "Sajjangarh (Monsoon Palace)", distance: "About 20 minutes by car" },
      { name: "Udaipur old city", distance: "About 25 minutes by car" },
    ],
    faqs: [],
  },
  {
    propertyId: "prop-013",
    rooms: [
      room("Planter's room", "King bed", ["Fireplace", "Estate view"]),
      room("Verandah room", "Queen bed", ["Opens onto the verandah"]),
      room("Twin room", "Two single beds", ["Estate view"]),
    ],
    host: {
      name: "Kaveri Ponnappa",
      role: "Owner",
      languages: ["English", "Hindi", "Kannada", "Kodava"],
      hostingSince: 2018,
      about: "Kaveri's family has grown coffee here for decades. She leads estate walks and serves Kodava meals.",
    },
    houseRules: [...standardRules, "Pets welcome", "Bonfire until 11 pm"],
    nearby: [
      { name: "Abbey Falls", distance: "About 20 minutes by car" },
      { name: "Raja's Seat", distance: "About 10 minutes by car" },
      { name: "Madikeri Fort", distance: "About 10 minutes by car" },
    ],
    faqs: [
      { question: "Can we see coffee being processed?", answer: "Estate walks run most mornings. Ask us to include one when you enquire." },
    ],
  },
];
