import { getWorkProjectHref } from "../../routes";

export interface ProjectLogo {
  name: string;
  src: string;
  href: string;
  /** Vrai quand l'image contient déjà le nom du projet. */
  isWordmark?: boolean;
}

export const projectLogosData: ProjectLogo[] = [
  {
    name: "Focusly",
    src: "/images/logos/focusly.webp",
    href: getWorkProjectHref("focusly"),
  },
  {
    name: "PixelPulse",
    src: "/images/logos/pixelpulse.webp",
    href: getWorkProjectHref("pixelpulse"),
    isWordmark: true,
  },
  {
    name: "Murmur",
    src: "/images/logos/murmur.svg",
    href: getWorkProjectHref("murmur"),
  },
  {
    name: "R_HabitTracker",
    src: "/images/logos/habittracker.webp",
    href: getWorkProjectHref("habit-tracker"),
  },
];
