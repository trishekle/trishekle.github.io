export type Project = {
  title: string;
  category: string;
  context: string;
  visual: 'graph' | 'playlist' | 'typing';
  question: string;
  approach: string;
  takeaway: string;
  takeawayLabel: string;
  github?: string;
};

export const site = {
  name: 'Trisha Dandapat',
  title: 'Trisha Dandapat | AI, Data Science & Product',
  description: 'Trisha Dandapat explores applied AI, data science, and product through projects in music discovery and personalization.',
  eyebrow: 'TRISHA · AI / DATA / PRODUCT',
  headline: 'I build intelligent products',
  headlineEmphasis: 'with data.',
  intro: 'I’m interested in how machine learning, statistical reasoning, and product thinking can come together to solve meaningful problems. I’m currently exploring applied AI, personalization, and data-driven experiences.',
  focus: 'Bayesian personalization and applied machine learning.',
  about: 'I’m Trisha, a student interested in the intersection of AI, data science, and product. I enjoy working on problems where data and models can help make an experience more useful, from music discovery to personalization. I’m exploring both the scientific side of applied machine learning and the product decisions that turn technical ideas into things people can use.',
  profileImage: {
    src: 'profile.jpg',
    alt: 'Portrait of Trisha Dandapat',
  },
  contact: {
    intro: 'If you’re working on applied AI, data, or thoughtful products, I’d love to connect.',
    github: 'https://github.com/trishekle',
    linkedin: '',
    email: '',
  },
};

export const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'Projects', id: 'projects' },
  { label: 'Interests', id: 'interests' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export const projects: Project[] = [
  {
    title: 'Artist Name Disambiguation',
    category: 'Data Science · Music Metadata',
    context: 'Independent project',
    visual: 'graph',
    question: 'When two artists share a name, how can we spot tracks that may be credited to the wrong one?',
    approach: 'I used track metadata and graph-based scoring to flag suspicious attributions for human review, leaving the metadata intact.',
    takeawayLabel: 'Evaluation',
    takeaway: 'Synthetic injection showed more promise for individual-track mislabels than for whole-album mislabels. Real-world performance is still an open question.',
    github: 'https://github.com/trishekle/Artist-name-Disambiguation',
  },
  {
    title: 'Deezer Playlist Recommendation Hackathon',
    category: 'Applied ML · Recommendation Systems',
    context: 'Team project',
    visual: 'playlist',
    question: 'Given a playlist title and a few of its tracks, what should play next?',
    approach: 'Our team explored candidate generators, a sequence model, and ranking models for playlist continuation.',
    takeawayLabel: 'Evaluation',
    takeaway: 'The final system scored 0.2004 on Val-B, the team’s fixed validation split of 4,999 playlists. The score is the harmonic mean of NDCG@50 and Recall@50.',
    github: 'https://github.com/trishekle/kira-deezer-hackathon',
  },
  {
    title: 'Bayesian Typing Personalization',
    category: 'Statistical AI · Personalization',
    context: 'Exploring',
    visual: 'typing',
    question: 'How much can a model learn about someone’s typing patterns from a small number of observations?',
    approach: 'I’m exploring whether an uncertainty-aware Bayesian model can estimate individual typing patterns from limited data.',
    takeawayLabel: 'Next question',
    takeaway: 'How would those estimates compare with a simple baseline as more observations become available?',
  },
];

export const interests = [
  { title: 'Applied AI', description: 'I’m curious about where machine learning can make an everyday task easier, and what it takes to make that capability useful in practice.' },
  { title: 'Personalization & Recommendations', description: 'I want to understand how systems can adapt to people and context, especially when they have only a little information to work with.' },
  { title: 'Product Thinking', description: 'I like starting with who has the problem, when it comes up, and what would make a solution worth using.' },
];

export const noteTopics = [
  'What makes a recommendation useful?',
  'How should a personalized system handle uncertainty?',
  'What can a single evaluation score leave out?',
];
