import photo from '../assets/images/profile.webp';

// Personal information shown across the site.
export const profile = {
  name: 'Aditya Putera Keliat',
  shortName: 'AK',
  role: 'UI/UX Designer & Informatics Student',
  tagline:
    'I design intuitive web and mobile experiences — from user research and prototypes to responsive front-end code.',
  location: 'Laguboti, Toba, Indonesia',
  email: 'adityakeliat1@gmail.com',
  // Put your CV in /public (e.g. public/cv.pdf) and set cvUrl: '/cv.pdf'.
  // Leave empty to hide the "Download CV" button.
  cvUrl: '',
  photo,
  availability: 'Open to UI/UX internships & collaborations',
};

export const about = {
  paragraphs: [
    "I'm an informatics undergraduate at Institut Teknologi Del with a strong focus on UI/UX design — user research, wireframing, interactive prototyping, and front-end implementation.",
    'I design intuitive web and mobile interfaces in Figma, run usability tests, and build responsive interfaces in code. I care about human-centered design, solving real user problems, and bridging design with development.',
  ],
  facts: [
    { label: 'Education', value: 'Bachelor of Informatics, Institut Teknologi Del' },
    { label: 'Focus', value: 'UI/UX design & front-end development' },
    { label: 'Interests', value: 'Human-centered design, design systems, usability' },
    { label: 'Based in', value: profile.location },
  ],
};
