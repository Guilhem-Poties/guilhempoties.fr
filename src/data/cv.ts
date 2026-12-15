// Source : CV de décembre 2026 (public/files/CV-Guilhem-POTIES.pdf).
// Chaque entrée porte sa version française (fr) et anglaise (en). Les liens `href` s'écrivent
// en français (/projets/…) : ils sont convertis vers /en/… automatiquement.
import { localizePath, type Lang } from '../i18n';

type Tr<T> = Record<Lang, T>;

const intro: Tr<string[]> = {
  fr: [
    "Étudiant ingénieur (Bac+5) en 3e année du cycle IMAC (Image, Multimédia, Audiovisuel et Communication) à l'ESIEE Paris — Université Gustave Eiffel.",
    'Ma formation me donne de solides bases en informatique, en multimédia et en audiovisuel. En dehors des cours, je tourne, je monte, je mixe et je monte sur scène.',
  ],
  en: [
    'Final-year engineering student (Master’s level) in the IMAC program (Image, Multimedia, Audiovisual and Communication) at ESIEE Paris — Université Gustave Eiffel.',
    'My studies give me solid foundations in computer science, multimedia and audiovisual production. Outside class, I shoot, edit, mix and get on stage.',
  ],
};

type Entry = { title: string; org: string; text: string };
const experiences: { period: string; href?: string; fr: Entry; en: Entry }[] = [
  {
    period: '2026',
    fr: {
      title: 'Technical Artist / Développeur graphique',
      org: 'Modulo Pi',
      text: "Stage de janvier à juillet 2026 pour enrichir la bibliothèque d'effets (shaders) du graphe du logiciel principal. J'ai codé ou adapté une centaine d'effets, dont des compute shaders, intégrés au logiciel et utilisés en concert — notamment sur la tournée d'Eric Clapton.",
    },
    en: {
      title: 'Technical Artist / Graphics Developer',
      org: 'Modulo Pi',
      text: "Internship from January to July 2026, expanding the effects library (shaders) of the main software's node graph. I wrote or adapted around a hundred effects, including compute shaders, which were built into the software and used in concerts — including Eric Clapton's tour.",
    },
  },
  {
    period: '2025',
    href: '/projets/jeu-d-echecs/',
    fr: {
      title: "Programmation d'un jeu d'échecs",
      org: 'IMAC',
      text: "Un jeu d'échecs complet en C++, avec une interface 2D en ImGui et un affichage 3D en OpenGL. Entièrement fonctionnel, récompensé par un 18/20.",
    },
    en: {
      title: 'Programming a chess game',
      org: 'IMAC',
      text: 'A complete chess game in C++, with a 2D interface in ImGui and 3D rendering in OpenGL. Fully functional, graded 18/20.',
    },
  },
  {
    period: '2023 — 2025',
    href: '/projets/?d=cinema',
    fr: {
      title: 'Création de courts-métrages',
      org: 'Université Gustave Eiffel · IMAC',
      text: "Sur plusieurs évènements et projets, j'ai réalisé ou participé à des courts-métrages à des postes variés : réalisateur, monteur, comédien, direction d'acteurs.",
    },
    en: {
      title: 'Making short films',
      org: 'Université Gustave Eiffel · IMAC',
      text: 'Across several events and projects, I directed or worked on short films in a range of roles: director, editor, actor, directing actors.',
    },
  },
  {
    period: '2021 — 2024',
    href: '/projets/place-aux-artistes/',
    fr: {
      title: 'Montage et réalisation vidéo',
      org: 'Département culturel de la ville de Bidart',
      text: 'Réalisation de trailers pour les spectacles des saisons culturelles, ainsi que de vidéos de présentation.',
    },
    en: {
      title: 'Video production and editing',
      org: 'Cultural department of the town of Bidart',
      text: "Trailers for the shows of the town's cultural seasons, as well as promotional videos.",
    },
  },
  {
    period: '2023',
    fr: {
      title: 'Développeur logiciel',
      org: 'Telerad',
      text: "Stage de mars à juillet 2023, prolongé en CDD : développement de programmes pour des systèmes embarqués de radio et d'interfaces web. Cryptographie, programmation web, réseau, gestion de données et installation de logiciels.",
    },
    en: {
      title: 'Software Developer',
      org: 'Telerad',
      text: 'Internship from March to July 2023, extended into a fixed-term contract: software for embedded radio systems and web interfaces. Cryptography, web programming, networking, data management and software installation.',
    },
  },
  {
    period: '2022 — 2023',
    href: '/projets/trocali/',
    fr: {
      title: "Développement d'une application web",
      org: 'IUT de Bayonne',
      text: 'Trocali, une application web de place de marché. Préconception et conception entièrement réalisées par notre groupe de projet.',
    },
    en: {
      title: 'Building a web application',
      org: 'IUT de Bayonne',
      text: 'Trocali, a marketplace web application. Pre-design and design carried out entirely by our project team.',
    },
  },
];

type Edu = { title: string; org: string; period: string; detail?: string };
const education: Tr<Edu>[] = [
  {
    fr: { title: 'Cycle ingénieur IMAC — 3e année', org: 'ESIEE Paris — Université Gustave Eiffel', period: 'Depuis 2023' },
    en: { title: 'IMAC engineering program — 3rd year', org: 'ESIEE Paris — Université Gustave Eiffel', period: 'Since 2023' },
  },
  {
    fr: { title: 'DUT Informatique', org: 'IUT de Bayonne — UPPA', period: '2021 — 2023' },
    en: { title: 'DUT in Computer Science (two-year degree)', org: 'IUT de Bayonne — UPPA', period: '2021 — 2023' },
  },
  {
    fr: {
      title: 'Baccalauréat général',
      org: 'Lycée André Malraux, Biarritz',
      period: '2018 — 2021',
      detail: 'Spécialités NSI et Physique-Chimie, Maths complémentaires, section euro anglais',
    },
    en: {
      title: 'French Baccalauréat',
      org: 'Lycée André Malraux, Biarritz',
      period: '2018 — 2021',
      detail: 'Majors in Computer Science and Physics-Chemistry, additional Maths, European English section',
    },
  },
];

const skills: Tr<{ title: string; items: string[] }>[] = [
  {
    fr: { title: 'Développement', items: ['C / C++', 'OpenGL', 'ImGui', 'GLSL', 'Shaders · compute shaders', 'HTML · CSS · JS', 'React', 'Python', 'Java'] },
    en: { title: 'Development', items: ['C / C++', 'OpenGL', 'ImGui', 'GLSL', 'Shaders · compute shaders', 'HTML · CSS · JS', 'React', 'Python', 'Java'] },
  },
  {
    fr: { title: 'Création audiovisuelle', items: ['Montage vidéo', 'Mixage audio', 'Motion design', 'After Effects', 'Photographie', 'Son', '3D'] },
    en: { title: 'Audiovisual creation', items: ['Video editing', 'Audio mixing', 'Motion design', 'After Effects', 'Photography', 'Sound', '3D'] },
  },
  {
    fr: { title: 'Gestion de projet', items: ["Président d'association étudiante", 'Agile / Scrum'] },
    en: { title: 'Project management', items: ['Student association president', 'Agile / Scrum'] },
  },
  {
    fr: { title: 'Architecture logicielle', items: ['Bases de données', 'UML', 'SQL', 'Réseaux'] },
    en: { title: 'Software architecture', items: ['Databases', 'UML', 'SQL', 'Networking'] },
  },
];

const softSkills: Tr<string[]> = {
  fr: ['Investissement', 'Travail en équipe', 'Créativité'],
  en: ['Commitment', 'Teamwork', 'Creativity'],
};

const interests: Tr<{ title: string; text: string }>[] = [
  {
    fr: { title: 'Musique', text: 'Une activité de DJ, et des premiers pas dans la production.' },
    en: { title: 'Music', text: 'DJing, and first steps into music production.' },
  },
  {
    fr: { title: 'Théâtre', text: 'Dix ans de participation active dans une compagnie semi-professionnelle.' },
    en: { title: 'Theater', text: 'Ten years of active involvement in a semi-professional company.' },
  },
  {
    fr: { title: 'Dessin', text: 'En autodidacte, sur papier comme en numérique.' },
    en: { title: 'Drawing', text: 'Self-taught, on paper and digitally.' },
  },
  {
    fr: { title: 'Sport', text: 'Pratique régulière de la musculation, de la course à pied et du volley.' },
    en: { title: 'Sport', text: 'Regular weight training, running and volleyball.' },
  },
];

const languages: Tr<{ title: string; level: string }>[] = [
  { fr: { title: 'Français', level: 'Langue maternelle' }, en: { title: 'French', level: 'Native' } },
  { fr: { title: 'Anglais', level: 'C1' }, en: { title: 'English', level: 'C1' } },
  { fr: { title: 'Espagnol', level: 'B1' }, en: { title: 'Spanish', level: 'B1' } },
];

/** The whole CV in one language. */
export function getCv(lang: Lang) {
  return {
    intro: intro[lang],
    experiences: experiences.map((e) => ({
      ...e[lang],
      period: e.period,
      href: e.href && localizePath(e.href, lang),
    })),
    education: education.map((e) => e[lang]),
    skills: skills.map((s) => s[lang]),
    softSkills: softSkills[lang],
    interests: interests.map((i) => i[lang]),
    languages: languages.map((l) => l[lang]),
  };
}
