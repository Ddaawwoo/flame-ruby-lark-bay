import type { LucideIcon } from "lucide-react";
import {
  Clapperboard,
  Film,
  Gamepad2,
  Globe,
  Image,
  Music,
  Radio,
  Settings,
  ShoppingBag,
  Tv,
  CloudSun,
  Folder,
} from "lucide-react";

export type Tile = {
  id: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
};

export type Shelf = {
  id: string;
  title: string;
  tiles: Tile[];
};

export const shelves: Shelf[] = [
  {
    id: "apps",
    title: "Aplikace",
    tiles: [
      { id: "cinema", title: "Cinema", icon: Clapperboard, blurb: "Filmy a seriály ve tvé knihovně." },
      { id: "tube", title: "Tube", icon: Tv, blurb: "Videa a živé přenosy." },
      { id: "music", title: "Music", icon: Music, blurb: "Alba, rádia a fronty." },
      { id: "photos", title: "Photos", icon: Image, blurb: "Alba z tohoto zařízení." },
      { id: "browser", title: "Browser", icon: Globe, blurb: "Web na velké obrazovce." },
      { id: "games", title: "Games", icon: Gamepad2, blurb: "Nainstalované hry." },
      { id: "files", title: "Files", icon: Folder, blurb: "Úložiště a USB." },
      { id: "store", title: "Store", icon: ShoppingBag, blurb: "Nové aplikace." },
    ],
  },
  {
    id: "continue",
    title: "Pokračovat",
    tiles: [
      { id: "night", title: "Noční směna", icon: Film, blurb: "Epizoda 4 · 32 min zbývá" },
      { id: "live", title: "Živě", icon: Radio, blurb: "Stanice Nova · právě teď" },
      { id: "album", title: "Afterglow", icon: Music, blurb: "Skladba 6 z 11" },
      { id: "match", title: "Zápas", icon: Tv, blurb: "2. poločas · pauza" },
    ],
  },
  {
    id: "system",
    title: "Systém",
    tiles: [
      { id: "weather", title: "Počasí", icon: CloudSun, blurb: "Brno · jasno, 4 °C" },
      { id: "settings", title: "Nastavení", icon: Settings, blurb: "Síť, obraz, zvuk, účty." },
    ],
  },
];
