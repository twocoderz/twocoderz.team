import { getWorkProjectHref } from "../../routes";

export interface Project {
  id: string;
  name: string;
  description: string;
  href: string;
  slides: string[];
  tall?: boolean;
  services?: string[];
}

export function findProjectById(projectId: string) {
  return portfolioData.find((project) => project.id === projectId);
}

export const portfolioData: Project[] = [
  {
    id: "focusly",
    name: "Focusly",
    description:
      "Tâches, minuteur de concentration et statistiques réunis au même endroit",
    href: getWorkProjectHref("focusly"),
    slides: [
      "/images/projects/focusly/couverture-1.webp",
      "/images/projects/focusly/couverture-2.webp",
    ],
    services: ["UI/UX & Maquettes", "Développement Web"],
  },
  {
    id: "pixelpulse",
    name: "PixelPulse",
    description:
      "Un blog complet, avec son éditeur d'articles, ses commentaires et son administration",
    href: getWorkProjectHref("pixelpulse"),
    slides: [
      "/images/projects/pixelpulse/couverture-1.webp",
      "/images/projects/pixelpulse/couverture-2.webp",
    ],
    services: ["UI/UX & Maquettes", "Développement Web"],
  },
  {
    id: "murmur",
    name: "Murmur",
    description:
      "Une application Android qui garde vos idées à la voix, sans connexion",
    href: getWorkProjectHref("murmur"),
    slides: [
      "/images/projects/murmur/carte-1.webp",
      "/images/projects/murmur/carte-2.webp",
    ],
    tall: true,
    services: ["UI/UX & Maquettes", "Applications Mobiles"],
  },
  {
    id: "habit-tracker",
    name: "R_HabitTracker",
    description:
      "Une application mobile pour installer une habitude et voir ses progrès",
    href: getWorkProjectHref("habit-tracker"),
    slides: [
      "/images/projects/habittracker/carte-1.webp",
      "/images/projects/habittracker/carte-2.webp",
    ],
    tall: true,
    services: ["UI/UX & Maquettes", "Applications Mobiles"],
  },
];
