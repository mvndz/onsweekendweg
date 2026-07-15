import { IMAGES } from "./images";

export interface Destination {
  id: string;
  name: string;
  flag: string;
  tagline: string;
  image: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "parijs",
    name: "Parijs",
    flag: "🇫🇷",
    tagline: "De stad van de liefde.",
    image: IMAGES.parijs,
  },
  {
    id: "maastricht",
    name: "Maastricht",
    flag: "🇳🇱",
    tagline: "Bourgondisch genieten tussen historische straatjes.",
    image: IMAGES.maastricht,
  },
  {
    id: "brussel",
    name: "Brussel",
    flag: "🇧🇪",
    tagline: "Chocolade, gezelligheid en prachtige pleinen.",
    image: IMAGES.brussel,
  },
];

export interface Duration {
  id: string;
  label: string;
  sublabel: string;
  nights: number;
  days: number;
}

export const DURATIONS: Duration[] = [
  {
    id: "2-nachten",
    label: "2 nachten",
    sublabel: "3 dagen samen",
    nights: 2,
    days: 3,
  },
  {
    id: "3-nachten",
    label: "3 nachten",
    sublabel: "4 dagen samen",
    nights: 3,
    days: 4,
  },
];

export interface Extra {
  id: string;
  emoji: string;
  label: string;
}

export const EXTRAS: Extra[] = [
  { id: "museum", emoji: "🏛", label: "Museum" },
  { id: "dierentuin", emoji: "🦁", label: "Dierentuin" },
  { id: "romantisch-diner", emoji: "🍷", label: "Romantisch diner" },
  { id: "boottocht", emoji: "🛥", label: "Boottocht" },
  { id: "picknick", emoji: "🧺", label: "Picknick" },
  { id: "shoppen", emoji: "🛍", label: "Shoppen" },
  { id: "koffietour", emoji: "☕", label: "Koffietour" },
  { id: "zonsondergang", emoji: "🌅", label: "Zonsondergang" },
  { id: "theater-musical", emoji: "🎭", label: "Theater of musical" },
  { id: "verrassing", emoji: "🎡", label: "Verrassingsactiviteit" },
];

export interface TripSelection {
  destination: Destination | null;
  duration: Duration | null;
  arrivalDate: Date | null;
  extras: string[];
  notes: string;
}

export const EMPTY_SELECTION: TripSelection = {
  destination: null,
  duration: null,
  arrivalDate: null,
  extras: [],
  notes: "",
};

export const STEP_LABELS = [
  "Bestemming",
  "Verblijfsduur",
  "Datum",
  "Extra's",
  "Bevestigen",
] as const;
