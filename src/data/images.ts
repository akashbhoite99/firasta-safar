/**
 * Sample photography from Unsplash (free to use under the Unsplash License).
 * Replace with property photos from Supabase Storage when the backend is connected.
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const photos = {
  // Villas and resorts
  modernPoolVilla: unsplash("1613490493576-7fde63acd811"),
  whitePoolVilla: unsplash("1600596542815-ffad4c1539a9"),
  eveningVilla: unsplash("1600585154340-be6161a56a0c"),
  hillsideWhiteVilla: unsplash("1512917774080-9991f1c4c750"),
  gardenPoolHouse: unsplash("1564013799919-ab600027ffc6"),
  contemporaryPoolHome: unsplash("1580587771525-78b9dba3b914"),
  glassPoolVilla: unsplash("1602343168117-bb8ffe3e2e9f"),
  tropicalResortPool: unsplash("1520250497591-112f2f40a3f4"),
  thatchedResortPool: unsplash("1566073771259-6a8506099945"),
  beachDeckPool: unsplash("1582719508461-905c673771fd"),
  palaceResortEvening: unsplash("1571896349842-33c89424de2d"),
  palmPoolDusk: unsplash("1551882547-ff40c63fe5fa"),
  poolAtNight: unsplash("1542314831-068cd1dbfeeb"),
  cliffInfinityPool: unsplash("1540541338287-41700207dee6"),
  infinityPoolView: unsplash("1571003123894-1f0594d2b5d9"),
  resortPoolLoungers: unsplash("1615460549969-36fa19521a4f"),
  palmLinedPool: unsplash("1610641818989-c2051b5e2cfd"),
  seaViewDeck: unsplash("1584132967334-10e028bd69f7"),

  // Cottages and cabins
  forestCabin: unsplash("1449158743715-0a90ebb6d2d8"),
  pineCabin: unsplash("1587061949409-02df41d5e562"),
  woodenCottage: unsplash("1595521624992-48a59aef95e3"),
  lagoonCottage: unsplash("1499793983690-e29da59ef1c2"),

  // Interiors
  mountainViewRoom: unsplash("1596394516093-501ba68a0ba6"),
  warmBedroom: unsplash("1618773928121-c32242e63f39"),
  brightBedroom: unsplash("1631049307264-da0ec9d70304"),
  windowLounge: unsplash("1568495248636-6432b97bd949"),
  viewBedroom: unsplash("1578683010236-d716f9a3f461"),
  modernLiving: unsplash("1600607687939-ce8a6c25118c"),

  // Landscapes and destinations
  goaBeach: unsplash("1512343879784-a960bf40e7f2"),
  hawaMahal: unsplash("1477587458883-47145ed94245"),
  rajasthanFort: unsplash("1599661046289-e31897846e41"),
  snowPeaks: unsplash("1626621341517-bbf3d9990a23"),
  himalayanValley: unsplash("1605649487212-47bdab064df7"),
  aboveTheClouds: unsplash("1506905925346-21bda4d32df4"),
  greenValley: unsplash("1464822759023-fed622ff2c3b"),
  mistyHills: unsplash("1470071459604-3b5ec3a7fe05"),
  mountainLake: unsplash("1501785888041-af3ef285b470"),
  lakeJetty: unsplash("1439066615861-d1af74d74000"),
  palmBeach: unsplash("1519046904884-53103b34b206"),
  calmBeach: unsplash("1507525428034-b723cf961d3e"),
  forest: unsplash("1441974231531-c6227db76b6e"),
  forestBridge: unsplash("1447752875215-b2761acb3c5d"),
  waterfall: unsplash("1433086966358-54859d0ed716"),
  coastalDusk: unsplash("1561501900-3701fa6a0864"),

  // Package destinations (photos of the places, not of specific hotels)
  dalLakeHouseboats: unsplash("1595815771614-ade9d652a65d"),
  kashmirMeadow: unsplash("1598091383021-15ddea10925d"),
  kashmirValleyTown: unsplash("1597074866923-dc0589150358"),
  islandBeachPalm: unsplash("1586500036706-41963de24d8b"),
  rockyIslandShore: unsplash("1609766418204-94aae0ecfdfc"),
  tropicalIsland: unsplash("1544550581-1bcabf842b77"),
  haLongBay: unsplash("1528127269322-539801943592"),
  vietnamGoldenBridge: unsplash("1559592413-7cec4d0cae2b"),
  baliTemple: unsplash("1537996194471-e657df975ab4"),
  baliRiceTerraces: unsplash("1555400038-63f5ba517a47"),
  thaiLongtailBoats: unsplash("1552465011-b4e21bf6e79a"),
  thaiTemple: unsplash("1528181304800-259b08848526"),
  dubaiSkyline: unsplash("1512453979798-5ea266f8880c"),
  dubaiSailHotel: unsplash("1518684079-3c830dcef090"),

  // Experiences and people
  privateDining: unsplash("1414235077428-338989a2e8c0"),
  localRestaurant: unsplash("1517248135467-4c7edcad34c4"),
  spaMassage: unsplash("1544161515-4ab6ce6db874"),
  bonfire: unsplash("1475483768296-6163e08872a1"),
  trek: unsplash("1551632811-561732d1e306"),
  celebration: unsplash("1530103862676-de8c9debad1d"),
  celebrationDinner: unsplash("1511795409834-ef04bbd61622"),
  dogs: unsplash("1548199973-03cce0bbc87b"),
  friendsGroup: unsplash("1529156069898-49953e39b3ac"),
  familySunset: unsplash("1511895426328-dc8714191300"),
} as const;
