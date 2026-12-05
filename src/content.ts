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
  description: 'Trisha Dandapat builds with applied machine learning and data, from solar anomaly detection to music recommendation and personalization.',
  eyebrow: 'TRISHA · AI / DATA / PRODUCT',
  headline: 'I build intelligent products',
  headlineEmphasis: 'with data.',
  intro: 'I’m interested in how machine learning, statistical reasoning, and product thinking can come together to solve meaningful problems. I’m currently exploring applied AI, personalization, and data-driven experiences.',
  focus: 'Bayesian personalization and applied machine learning.',
  about: 'I’m Trisha, a data science student interested in how machine learning can make products more personal and useful. I like working through the whole problem, from making sense of messy data and testing a model to building something people can use.',
  education: {
    program: 'BSc in Artificial Intelligence, Data and Management Sciences',
    school: 'CentraleSupélec and ESSEC Business School',
    dates: '2025–2029',
    detail: 'My coursework spans probability, optimization, programming, and marketing analytics. I’m a program ambassador and a member of Automatants, where I’ve implemented neural networks in Python.',
  },
  activities: 'I volunteered at HackEurope 2026 and previously led volunteers on fundraising and community outreach projects.',
  profileImage: {
    src: 'profile.jpg',
    alt: 'Portrait of Trisha Dandapat',
  },
  contact: {
    intro: 'If you’re working on applied AI, data, or thoughtful products, I’d love to connect.',
    availability: 'I’m looking for a 3–4 month data science internship starting May 2027.',
    github: 'https://github.com/trishekle',
    linkedin: 'https://www.linkedin.com/in/trisha-dandapat',
    email: '',
  },
};

export const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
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
    approach: 'I built a modular Python package with graph-based scoring and a Streamlit app for reviewing flagged tracks. The app leaves the source metadata intact.',
    takeawayLabel: 'Evaluation',
    takeaway: 'I used leave-one-out scoring and synthetic injections to check the method. It performed better on individual-track mislabels than on whole-album mislabels. Real-world performance is still an open question.',
    github: 'https://github.com/trishekle/Artist-name-Disambiguation',
  },
  {
    title: 'Deezer Playlist Recommendation Hackathon',
    category: 'Applied ML · Recommendation Systems',
    context: 'Team project',
    visual: 'playlist',
    question: 'Given a playlist title and a few of its tracks, what should play next?',
    approach: 'Our team explored candidate generators, a sequence model, and ranking models. I independently tested an approach using similarities between playlists and shared where it fell short.',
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

export const otherWork = [
  {
    title: 'Vanity Plate Classifier',
    context: 'Course capstone',
    description: 'Built a text-classification pipeline with TF-IDF and compared linear SVM and logistic regression models. I deployed the classifier as a Flask app.',
    github: 'https://github.com/trishekle/DMV-Classifier-model',
  },
  {
    title: 'Kestrel',
    context: 'Secure Horizons 2026 · Team project',
    description: 'Built safeguards for tool-using AI agents with my hackathon team. I contributed to policy checks, Amazon Bedrock integration, and evaluation.',
    github: 'https://github.com/trishekle/Kestrel',
  },
];

export const experience = [
  {
    organization: 'Deloitte',
    role: 'Data & AI Intern',
    dates: 'June–August 2026',
    description: 'I built a statistical testing framework to explore how 13 HR features related to employee attrition. I used the findings to engineer features and build a calibrated logistic regression model for retention risk.',
    outcome: 'I packaged the analysis as a reusable Python module and containerized it with Docker so the work could be rerun.',
  },
  {
    organization: 'Enedis',
    role: 'Data Science Intern',
    dates: 'April 2026',
    description: 'My team used five years of solar-production data from 20 producers to detect clipping, when measured output flattens unexpectedly. We compared a plateau rule with a Random Forest classifier and smoothed its predictions.',
    outcome: 'On manually labeled events, F3 rose from about 0.48 for the rule to 0.66 for the classifier. I built a Plotly dashboard to help reviewers inspect results by producer.',
  },
];

export const interests = [
  { title: 'Applied AI', description: 'I’m curious about how machine learning can make digital experiences more intuitive and accessible, and how to test whether it does.' },
  { title: 'Personalization & Recommendations', description: 'I want to understand how systems can adapt to people and context, especially when they have only a little information to work with.' },
  { title: 'Product Thinking', description: 'I like starting with who has the problem, when it comes up, and what would make a solution worth using.' },
];

export const noteTopics = [
  'What makes a recommendation useful?',
  'How should a personalized system handle uncertainty?',
  'What can a single evaluation score leave out?',
];
