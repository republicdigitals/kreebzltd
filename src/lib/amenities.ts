import {
  Waves, Dumbbell, MoveVertical, House, Zap, ShieldCheck, Cctv, BellRing,
  Car, TreePalm, Sun, AirVent, CookingPot, WashingMachine, BedDouble,
  Clapperboard, Flame, Bath, Fence, SolarPanel, Wifi, Users, Baby,
  type LucideIcon,
} from "lucide-react";

export interface AmenityDef {
  key: string;
  label: string;
  Icon: LucideIcon;
}

/**
 * Canonical amenity catalog — amenities are stored as these keys in
 * Property.amenities so the frontend can render real icons. The admin
 * editor presents them as checkboxes; anything not in the catalog can't
 * be entered, by design (free-text amenities made icons impossible).
 */
export const AMENITY_CATALOG: AmenityDef[] = [
  { key: "pool", label: "Swimming pool", Icon: Waves },
  { key: "gym", label: "Gym", Icon: Dumbbell },
  { key: "elevator", label: "Elevator", Icon: MoveVertical },
  { key: "smart-home", label: "Smart home", Icon: House },
  { key: "generator", label: "Standby generator", Icon: Zap },
  { key: "solar", label: "Solar / inverter", Icon: SolarPanel },
  { key: "security", label: "24-hour security", Icon: ShieldCheck },
  { key: "cctv", label: "CCTV", Icon: Cctv },
  { key: "concierge", label: "Concierge service", Icon: BellRing },
  { key: "parking", label: "Private parking", Icon: Car },
  { key: "garden", label: "Garden", Icon: TreePalm },
  { key: "terrace", label: "Terrace", Icon: Sun },
  { key: "ac", label: "Air conditioning", Icon: AirVent },
  { key: "fitted-kitchen", label: "Fitted kitchen", Icon: CookingPot },
  { key: "laundry", label: "Laundry room", Icon: WashingMachine },
  { key: "staff-quarters", label: "Staff quarters", Icon: BedDouble },
  { key: "cinema", label: "Cinema room", Icon: Clapperboard },
  { key: "sauna", label: "Sauna", Icon: Flame },
  { key: "jacuzzi", label: "Jacuzzi", Icon: Bath },
  { key: "gated", label: "Gated estate", Icon: Fence },
  { key: "wifi", label: "Fibre internet", Icon: Wifi },
  { key: "clubhouse", label: "Clubhouse", Icon: Users },
  { key: "playground", label: "Children's playground", Icon: Baby },
];

const byKey = new Map(AMENITY_CATALOG.map((a) => [a.key, a]));

/** Normalise a raw/free-text amenity to its catalog key, or null when unknown. */
export function amenityKey(raw: string): string | null {
  const norm = raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (byKey.has(norm)) return norm;
  const aliases: Record<string, string> = {
    "swimming-pool": "pool", "private-pool": "pool", "pool-deck": "pool",
    "smart-home-system": "smart-home", "home-automation": "smart-home",
    "standby-power": "generator", "backup-generator": "generator",
    "inverter": "solar", "solar-power": "solar", "solar-inverter": "solar",
    "24hr-security": "security", "24-7-security": "security", "manned-security": "security",
    "gated-community": "gated", "gated-estate": "gated",
    "bq": "staff-quarters", "boys-quarters": "staff-quarters", "servant-quarters": "staff-quarters",
    "internet": "wifi", "fibre": "wifi", "fibre-internet": "wifi",
    "air-conditioning": "ac", "aircon": "ac", "central-ac": "ac",
    "kitchen": "fitted-kitchen", "fitted-kitchens": "fitted-kitchen",
    "lift": "elevator",
    "fitness-center": "gym", "fitness-centre": "gym", "fitness": "gym",
    "rooftop-terrace": "terrace", "roof-terrace": "terrace",
    "cinema-room": "cinema", "home-cinema": "cinema", "home-theatre": "cinema",
    "car-park": "parking", "garage": "parking", "covered-parking": "parking",
  };
  return aliases[norm] ?? null;
}

export function amenityDef(key: string): AmenityDef | undefined {
  return byKey.get(key);
}

export const COMPLETION_STATUSES = [
  { value: "off-plan", label: "Off-plan" },
  { value: "under-construction", label: "Under construction" },
  { value: "completed", label: "Completed" },
] as const;

export function completionLabel(value: string | null | undefined): string {
  if (!value) return "";
  const hit = COMPLETION_STATUSES.find((s) => s.value === value.trim().toLowerCase());
  return hit ? hit.label : value;
}
