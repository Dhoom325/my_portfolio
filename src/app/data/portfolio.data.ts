/** Everything you are likely to edit lives in this file. */
export interface Link { label: string; url: string }
export interface Project {
  id: string; kind: string; name: string; short: string; brief: string; highlights: string[]; stack: string[]; links: Link[];
  /** File in public/img. */
  image: string; video?: string;
}

export const PROFILE = {
  email: 'dhoomkumar018@gmail.com',
  phone: '+91 6362948853',
  whatsapp: 'https://wa.me/6362948853',
  github: 'https://github.com/Dhoom325',
  linkedin: 'https://www.linkedin.com/in/dhoom-kumar-3bb736307/',
  photo: 'img/dhoom.webp',
  resume: 'Dhoom_Kumar_Resume.pdf',
  hackerrank: 'https://www.hackerrank.com/profile/dhoomkumar018',
};

export const STACK: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'Java', '.NET'] },
  { group: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'C#'] },
  { group: 'Databases', items: ['MongoDB', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux', 'Oracle Cloud'] },
  { group: 'Concepts', items: ['DSA', 'OOP', 'REST APIs', 'DBMS', 'Full-Stack'] },
];

/** Client work from the internship comes first, then personal projects. */
export const PROJECTS: Project[] = [
  { id: 'nalapad', kind: 'client_work', name: 'Nalapad Academy', short: 'Cambridge school website',
    brief: 'Website for a Cambridge school in Indiranagar, built as client work during my internship at Native Creativ.',
    highlights: ['Admissions for 2027-28', 'Campus visit booking', 'A personalised "Play their day" experience', 'Programmes from age 2 to 18'],
    stack: [], image: 'img/nalapad.png',
    links: [{ label: 'Visit live site', url: 'https://nalapadac.netlify.app' }] },
  { id: 'ptst', kind: 'client_work', name: 'Todarmal Smarak Trust', short: 'Trust website, Hindi and English',
    brief: 'Website for Pandit Todarmal Smarak Trust, Jaipur, built as client work during my internship.',
    highlights: ['Hindi and English', 'Jain calendar', 'Donations, cart and membership', 'Library, video and audio'],
    stack: ['Next.js'], image: 'img/ptst.png',
    links: [{ label: 'Visit live site', url: 'https://ptstweb.netlify.app/' }] },
  { id: 'univia', kind: 'personal_project', name: 'UNIVIA', short: 'College management platform',
    brief: 'One platform for students, faculty and administrators to handle admissions, attendance, fees and results.',
    highlights: ['Online admissions and tracking', 'Daily attendance records and alerts', 'Fee payments and receipts', 'Exams and grade cards'],
    stack: ['React'], image: 'img/univia.png',
    links: [{ label: 'Visit live site', url: 'https://collgemangsystem.netlify.app/' }] },
  { id: 'movie', kind: 'personal_project', name: 'Movie Review', short: 'Movie discovery and reviews',
    brief: 'Discover movies with trailers, reviews and ratings.',
    highlights: ['Movie search', 'Trailers and details', 'Login and registration', 'User reviews stored in MongoDB'],
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'OMDb API'], image: 'img/movie.png',
    links: [{ label: 'Live demo', url: 'https://deft-pixie-3602c0.netlify.app/' }, { label: 'Code', url: 'https://github.com/Dhoom325/movie_review-project' }] },
  { id: 'verinews', kind: 'personal_project', name: 'VeriNews', short: 'Fake news detection',
    brief: 'Classifies a news article as real or fake with a fine-tuned RoBERTa model and surfaces related coverage.',
    highlights: ['Real or fake prediction', 'Second opinion from an LLM', 'Key terms behind a result', 'Related news coverage'],
    stack: ['Python', 'RoBERTa', 'PyTorch', 'Streamlit', 'scikit-learn'], image: 'img/verinews.png',
    links: [{ label: 'Code', url: 'https://github.com/Dhoom325/VeriNews' }] },
  { id: 'fish', kind: 'personal_project', name: 'Fish Tracking', short: 'Computer vision',
    brief: 'Detects moving fish in pond video and draws a box around each one.',
    highlights: ['Background subtraction', 'Contour detection', 'Live fish count on each frame'],
    stack: ['Python', 'OpenCV'], image: 'img/fish.jpg', video: 'media/fish.mp4',
    links: [{ label: 'Code', url: 'https://github.com/Dhoom325/fish-tracking-system' }] },
];

export const COURSEWORK = ['Data Structures and Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems',
  'Computer Networks', 'Full-Stack Web Development', 'Cloud Computing', 'AI and Machine Learning', 'Generative AI and LLMs'];

export interface Certification {
  name: string; short: string; by: string; date: string;
  /** Certificate picture in public/img. Leave out to show a text card. */
  image?: string; note?: string; verify?: string;
}

export const CERTIFICATIONS: Certification[] = [
  { name: 'Oracle Cloud Infrastructure 2025 DevOps Professional', short: 'DevOps', by: 'Oracle University', date: 'September 2025',
    image: 'img/cert-devops.webp', note: 'Valid until September 2027' },
  { name: 'Oracle Certified Foundations Associate, Java', short: 'Java', by: 'Oracle University', date: 'June 2025',
    image: 'img/cert-java.webp' },
  { name: 'Generative AI with Large Language Models', short: 'Gen AI', by: 'DeepLearning.AI and AWS', date: 'September 2026',
    image: 'img/cert-genai.webp', note: 'Online course on Coursera', verify: 'https://coursera.org/verify/UF2FJ8UIS9PK' },
];
/** Shorter courses, listed as rows without pictures. Add url to show a "View" link. */
export const COURSES: { name: string; by: string; url?: string }[] = [
  { name: 'Backend Development: Node.js, Express, MongoDB & REST APIs', by: 'Board Infinity' },
  { name: 'Text and Speech Analytics', by: 'Alliance University' },
  { name: 'Introduction to Agile Development and Scrum', by: 'IBM' },
];