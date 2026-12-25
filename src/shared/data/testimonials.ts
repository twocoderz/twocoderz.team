export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  company: string;
  quote: string;
  src: string;
}

/**
 * Vide tant qu'aucun client n'a donné un avis : les sections d'avis de
 * l'accueil et de la page À propos restent masquées. Ajouter un vrai avis ici
 * suffit à les faire réapparaître.
 */
export const testimonialsData: Testimonial[] = [];

export const testimonialsDataforAbout: Testimonial[] = [];
