// Textes du site Réno Rime Charpente Couverture Sàrl.

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const lien = (chemin: string) => (chemin.startsWith('/') ? `${base}${chemin}` : chemin);

export const maquette = {
  texte: 'Maquette réalisée par',
  lien: 'https://www.toplead.ch',
  libelleLien: 'toplead.ch',
};

export const entreprise = {
  nom: 'Réno Rime Charpente Couverture Sàrl',
  nomCourt: 'Réno Rime',
  region: 'la région de Cossonay',
  adresse: 'Chemin du Levant 7',
  npaVille: '1304 Cossonay-Ville',
  telephone: '079 764 25 64',
  telephoneLien: '+41797642564',
  email: 'yann@renorime.ch', // donné par Joël le 09.12.2026
  instagram: { compte: '@reno_rime_charpente', lien: 'https://www.instagram.com/reno_rime_charpente/' },
  ficheGoogle: 'https://maps.google.com/?cid=1729461971751667560',
};

export const nav = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Prestations', href: '#prestations' },
  { label: 'Chantiers et actualités', href: '#realisations' },
  { label: 'Avis', href: '#avis' },
  { label: 'Contact', href: '#contact' },
];

export const accueil = {
  titre: 'Charpente, couverture\net isolation à Cossonay',
  texte:
    'Charpente, couverture et isolation : Réno Rime s’occupe de votre projet complet, du dessin à la réalisation.',
  photo: 'couverture.jpg',
  alt: 'Rénovation d’une toiture par Réno Rime, avec vue sur le lac',
  badge: { chiffre: '5,0 sur Google', texte: '3 avis clients' },
  points: ['Charpente', 'Couverture', 'Isolation'],
};

export const prestations = {
  surtitre: 'Nos prestations',
  titre: 'De la charpente\nà l’isolation',
  liste: [
    {
      titre: 'Charpente',
      texte: 'Charpentes neuves et rénovations, préparées puis levées à la grue sur le chantier.',
      photo: 'charpente.jpg',
      picto: 'charpente',
    },
    {
      titre: 'Couverture',
      texte: 'Rénovation et réfection de toitures, avec échafaudage et sécurité du chantier.',
      photo: 'couverture.jpg',
      picto: 'isolation',
    },
    {
      titre: 'Isolation',
      texte: 'Rénovation énergétique : isolation des toitures avec isofloc, et des façades avec bardage en bois.',
      photo: 'isofloc-camion.jpg',
      picto: 'isolation',
      lien: { texte: 'Lire notre article sur isofloc', href: '/actualites/isofloc/' },
    },
    // Cartes nommées d'après leurs photos et les messages de Joël du 07.12.2026 (surélévation, agrandissement, granges, bardage). 10.12.2026.
    {
      titre: 'Surélévations et agrandissements',
      texte: 'Éléments de murs en bois posés à la grue, pour surélever ou agrandir une maison.',
      photo: 'ossature.jpg',
      picto: 'ossature',
    },
    {
      titre: 'Granges et bardages',
      texte: 'Rénovation de granges et de vieilles fermes, façades habillées de bois.',
      photo: 'remise.jpg',
      picto: 'charpente',
    },
    {
      titre: 'Pergolas de terrasse',
      texte: 'Pergola en bois contre la façade, pour profiter de la terrasse à l’ombre.',
      photo: 'pergola.jpg',
      picto: 'couvert',
    },
    {
      titre: 'Couverts en bois',
      texte: 'Couvert devant l’entrée de la maison, avec un local de rangement habillé de bois.',
      photo: 'carport.jpg',
      picto: 'couvert',
    },
    {
      titre: 'Aménagement des combles',
      texte: 'Lambris en bois sous les combles, avec trappes d’accès au rangement.',
      photo: 'lambris.jpg',
      picto: 'interieur',
    },
  ],
};

export const entrepriseSection = {
  surtitre: 'L’entreprise',
  titre: 'Du dessin\nà la réalisation',
  // Texte validé par Adrien le 10.12.2026 : un paragraphe, puis des points courts (on ne doit pas lire).
  texte:
    'Depuis 2018, notre jeune équipe de Cossonay-Ville rénove et transforme les maisons entre Morges, Yverdon et le pied du Jura. Une seule équipe dessine, construit et isole votre projet : un seul interlocuteur, du premier rendez-vous à la fin du chantier.',
  photo: 'toiture-grue.jpg',
  alt: 'L’équipe Réno Rime sur une charpente, pendant le levage à la grue',
  points: [
    { titre: 'Une seule équipe, du dessin au chantier', texte: '' },
    { titre: 'Spécialistes de la rénovation', texte: '' },
    { titre: 'Applicateur isofloc diplômé', texte: '' },
    { titre: 'Une trentaine de chantiers par année', texte: '' },
    { titre: 'On passe voir chez vous', texte: '' },
    { titre: '5,0 sur Google', texte: '' },
  ],
};

// Vrais avis de la fiche Google (relevé du 24.11.2026). Textes repris tels quels.
export const avis = {
  surtitre: 'Avis Google',
  titre: 'Ce que disent nos clients',
  note: '5,0 sur 5 · 3 avis Google',
  liste: [
    { texte: 'Équipe jeune et dynamique, très bon accueil. A recommander absolument. Big up', nom: 'Jean-Luc Desaules' },
    { texte: 'Très bonne équipe, pros, serviables et très compétants. Je recommande cette entreprise !', nom: 'Walter P.' },
  ],
};

// Photos de la fiche Google. Lieux inconnus : on ne les affiche pas.
export const realisations = {
  // Un seul titre (10.12.2026, demandé par Adrien). Les articles se placent en tête de la galerie, le plus récent d'abord.
  titre: 'Chantiers et actualités',
  liste: [
    // Titre de la carte d'après les recherches Google en Suisse : isofloc 720, isolation chaleur 590, isolation toiture 110 par mois.
    { photo: 'isofloc-chantier-gimel.jpg', titre: 'Isofloc : l’isolation de toiture qui protège de la chaleur', lien: '/actualites/isofloc/', bouton: 'Lire l’article' },
    { photo: 'levage.jpg', titre: 'Levage d’une charpente à la grue' },
    { photo: 'ossature.jpg', titre: 'Pose d’éléments en bois' },
    { photo: 'remise.jpg', titre: 'Grange en bois avec porte coulissante' },
    { photo: 'toiture-grue.jpg', titre: 'Charpente de toiture' },
    { photo: 'pergola.jpg', titre: 'Pergola sur terrasse' },
  ],
};

export const region = {
  surtitre: 'Où nous trouver',
  titre: 'À Cossonay-Ville',
  texte: 'Notre entreprise se trouve au Chemin du Levant 7, à Cossonay-Ville. Retrouvez notre fiche Google, nos avis et nos photos.',
  carte: 'Réno Rime Charpente Couverture Sàrl, Chemin du Levant 7, 1304 Cossonay',
};

export const contact = {
  surtitre: 'Contact',
  titre: 'Parlons de votre projet',
  texte: 'Décrivez-nous votre projet de charpente, de toiture, d’isolation ou de construction en bois. Nous vous rappelons.',
  texteAppel: 'Un projet de charpente, de toiture, d’isolation ou de construction en bois ? Appelez-nous directement.',
  types: ['Charpente', 'Couverture', 'Isolation', 'Surélévation ou agrandissement', 'Autre'],
};

export const appel = {
  titre: 'Un projet en bois ?',
  texte: 'Charpente, toiture ou isolation : appelez-nous ou envoyez votre demande.',
  texteAppel: 'Charpente, toiture ou isolation : appelez-nous.',
  photo: 'charpente.jpg',
};
