import giziKuImage from '../assets/images/giziku.webp';
import jelajahTobaImage from '../assets/images/jelajahtoba.webp';
import pawcareImage from '../assets/images/pawcare.webp';

// To add a project, append an object to this array.
// - featured: true  → shown large at the top of the Projects section
// - image: import a screenshot from src/assets/images and assign it here;
//          leave null to show a neutral placeholder.
// - demo / github: leave empty ('') to hide the link.
// - status: optional short label, e.g. 'In progress'
// Non-featured projects appear in a filterable grid under "More projects".
export const projects = [
  {
    id: 'pawcare',
    title: 'PawCare',
    subtitle: 'Pet Adoption Web Application',
    description:
      'A web-based platform that allows users to discover pets and submit adoption applications.',
    image: pawcareImage,
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'SQLite'],
    category: 'Web Development',
    github: '',
    demo: 'https://ifs24003-pabwe2026-proyek1-fe.vercel.app',
    featured: true,
    status: '',
  },
  {
    id: 'jelajahtoba',
    title: 'JelajahToba',
    subtitle: 'Batak Toba Cultural Platform · GEMASTIK XIX · UI/UX Designer',
    description:
      'Designed the end-to-end mobile experience — user flow, wireframes, and a high-fidelity interactive prototype — for a cultural tourism platform, plus a unified Batak Toba design system with clear typography and intuitive navigation.',
    image: jelajahTobaImage,
    technologies: ['Figma', 'User Flow', 'Wireframing', 'Prototyping', 'Design System'],
    category: 'UI/UX Design',
    github: '',
    demo: '',
    featured: true,
    status: '2026',
  },
  {
    id: 'giziku',
    title: 'GiziKu',
    subtitle: 'Digital Nutritional Label Scanner · SEVENT X · UI/UX Designer',
    description:
      'Designed the UI/UX architecture of a health mobile app that deciphers packaged-food nutrition labels, using user journey mapping and a clear visual hierarchy to simplify complex nutritional metrics.',
    image: giziKuImage,
    technologies: ['Figma', 'User Journey', 'Information Hierarchy', 'Mobile UI'],
    category: 'UI/UX Design',
    github: '',
    demo: '',
    featured: true,
    status: '2026',
  },
  {
    id: 'gdrive-usability',
    title: 'Google Drive Usability Evaluation',
    subtitle: 'Human-Computer Interaction Course · UX Researcher & Evaluator',
    description:
      "Ran usability testing and heuristic evaluation of Google Drive based on Nielsen's five usability quality attributes with 52 survey respondents, then presented redesign recommendations from quantitative and qualitative findings.",
    image: null,
    technologies: ['Usability Testing', 'Heuristic Evaluation', 'Survey', 'UX Research'],
    category: 'UX Research',
    github: '',
    demo: '',
    featured: false,
    status: '2026',
  },
  {
    id: 'delcom-apps',
    title: 'Delcom Cash Flow & Lost-and-Found',
    subtitle: 'Web Applications · UI/UX & Frontend Developer',
    description:
      'Designed responsive interfaces in Figma and built them as interactive web pages, keeping the transition from UX prototype to frontend code seamless.',
    image: null,
    technologies: ['Figma', 'React', 'Next.js', 'Tailwind CSS'],
    category: 'Web Development',
    github: '',
    demo: '',
    featured: false,
    status: '2025 — 2026',
  },
];
