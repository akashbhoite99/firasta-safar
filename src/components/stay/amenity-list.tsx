import {
  AirVent,
  Bath,
  Car,
  ChefHat,
  Coffee,
  Dices,
  Flame,
  Flower2,
  Footprints,
  Gamepad2,
  Landmark,
  Leaf,
  Mountain,
  Music,
  PawPrint,
  Plane,
  Sailboat,
  Sparkles,
  SprayCan,
  Sun,
  Trees,
  Tv,
  Umbrella,
  UserRound,
  Utensils,
  Waves,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "Private pool": Waves,
  "Shared pool": Waves,
  "Rooftop pool": Waves,
  "Wi-Fi": Wifi,
  "Air conditioning": AirVent,
  "Free parking": Car,
  Caretaker: UserRound,
  "Chef on request": ChefHat,
  "Seafood chef": ChefHat,
  "Home-cooked meals": Utensils,
  Restaurant: Utensils,
  "Breakfast included": Coffee,
  "Pet-friendly": PawPrint,
  Bonfire: Flame,
  Fireplace: Flame,
  Barbecue: Flame,
  Lawn: Leaf,
  Garden: Flower2,
  Terrace: Sun,
  "Lake view": Mountain,
  "Valley view": Mountain,
  "Lake access": Sailboat,
  Kayaking: Sailboat,
  "Beach access": Umbrella,
  "Power backup": Zap,
  "Music system": Music,
  "Home theatre": Tv,
  "Games room": Gamepad2,
  "Board games": Dices,
  Spa: Bath,
  "Yoga deck": Sparkles,
  Housekeeping: SprayCan,
  "Airport transfers": Plane,
  "Heritage walks": Landmark,
  "Estate walks": Footprints,
};

const VISIBLE = 10;

/** Amenities with icons; anything past the first 10 sits behind "Show all" */
export function AmenityList({ amenities }: { amenities: string[] }) {
  const item = (name: string) => {
    const Icon = icons[name] ?? Trees;
    return (
      <li key={name} className="flex items-center gap-3 text-charcoal/85">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ocean/10 text-ocean">
          <Icon className="size-4.5" aria-hidden />
        </span>
        {name}
      </li>
    );
  };
  const rest = amenities.slice(VISIBLE);

  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2">{amenities.slice(0, VISIBLE).map(item)}</ul>
      {rest.length > 0 && (
        <details className="group mt-4">
          <summary className="cursor-pointer list-none font-semibold text-ocean hover:underline [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show all {amenities.length} amenities</span>
            <span className="hidden group-open:inline">Show fewer</span>
          </summary>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">{rest.map(item)}</ul>
        </details>
      )}
    </div>
  );
}

