export type Project = {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  icon?: string;
  initials: string;
  featured?: boolean;
};

// Remplace les URL de démonstration par les vrais liens des sites de la promo.
export const projects: Project[] = [
  {
    id: 'tcg',
    name: 'MMI TCG',
    description: 'Un jeu de cartes imaginé et développé par les étudiants.',
    category: 'Jeux',
    url: 'https://example.com',
    initials: 'TCG',
    featured: true,
  },
  {
    id: 'revisions',
    name: 'MMI Révisions',
    description: 'Un espace pour retrouver et réviser les notions des cours.',
    category: 'Révisions',
    url: 'https://example.com',
    initials: 'MR',
    featured: true,
  },
  {
    id: 'cours',
    name: 'Ressources de cours',
    description: 'Les supports et ressources utiles de la promo.',
    category: 'Cours',
    url: 'https://example.com',
    initials: 'RC',
  },
];

export const categories = ['Tous', ...Array.from(new Set(projects.map((project) => project.category)))];
