const image = (name: string) => '/images/' + name + '.webp';

export const media = {
  logo: image('logo'), poster: image('poster'), tiger: image('tiger'),
  karate: image('karate'), dojo: image('dojo'), yoga: image('yoga'), outdoor: image('outdoor'),
  banners: [1, 2, 3, 4, 5].map(n => image('banner-' + n)),
};

export const site = {
  name: 'Japan Shotokan Karate do Seikenkai Sri Lanka',
  japanese: '日本松濤館空手道 誠拳会',
  description: 'Traditional Shotokan Karate, yoga and complementary training in Sri Lanka.',
  url: process.env.NEXT_PUBLIC_SITE_URL,
  heroVideo: process.env.NEXT_PUBLIC_HERO_VIDEO ?? '/videos/hero.mp4',
  phone: '', email: '', whatsapp: '', mapEmbed: '', mapUrl: '',
  social: [] as { name: string; url: string }[],
  location: 'Colombo, Sri Lanka',
};

export const headmasters: { name: string; role: string; affiliation: string[]; portrait?: string }[] = [
  {
    name: 'Nobuyuki Nakamura',
    portrait: image('headmasters/nobuyuki-nakamura'),
    role: 'Chairman (World)',
    affiliation: ['Japan Shotokan Karate-do Seikenkai'],
  },
  {
    name: 'Nilantha Wickramagalle',
    portrait: image('headmasters/nilantha-wickramagalle-portrait'),
    role: 'Chairman, Representative & Chief Instructor (Sri Lanka)',
    affiliation: ['Japan Shotokan Karate Do Seikenkai'],
  },
];

type Branch = {
  id: string;
  name: string;
  location: string;
  headmaster: string;
  rank?: string;
  image?: string;
  portrait?: string;
  phone?: string;
  schedule?: string;
};

export const branches: Branch[] = [
  { id: 'kandy', name: 'Kandy Branch', location: 'Kandy, Central Province', headmaster: 'Nimal Perera', image: image('branches/kandy'), portrait: image('headmasters/nimal-perera') },
  { id: 'colombo', name: 'Colombo Branch', location: 'Colombo, Western Province', headmaster: 'Ruwan De Silva', image: image('branches/colombo'), portrait: image('headmasters/ruwan-de-silva') },
  { id: 'gampaha', name: 'Gampaha Branch', location: 'Gampaha, Western Province', headmaster: 'Pradeep Fernando', image: image('branches/gampaha'), portrait: image('headmasters/pradeep-fernando') },
  { id: 'kurunegala', name: 'Kurunegala Branch', location: 'Kurunegala, North Western Province', headmaster: 'Lalith Jayasinghe', image: image('branches/kurunegala'), portrait: image('headmasters/lalith-jayasinghe') },
];

type Program = [id: string, title: string, audience: string, description: string];
export const programs: Record<string, Program[]> = {
  karate: [
    ['kids', 'Kids Class', 'Ages 6–12', 'Build coordination, confidence and good training habits in a supportive group.'],
    ['youth', 'Youth Class', 'Ages 13–17', 'Develop focus and fitness through structured Shotokan practice.'],
    ['adult', 'Adult Class', 'Ages 18+', 'Develop fitness, control and confidence at your own pace.'],
  ],
  yoga: [
    ['hatha', 'Hatha Yoga', 'All levels', 'Explore foundational poses, alignment and steady breathing.'],
    ['vinyasa', 'Vinyasa Yoga', 'All levels', 'Link breath with movement through flowing sequences.'],
    ['meditation', 'Meditation & Breathing', 'All levels', 'Practise mindful breathing and build a quieter, more focused routine.'],
  ],
  other: [
    ['fitness', 'Fitness Training', 'All levels', 'Build stamina, strength and general fitness.'],
    ['mobility', 'Stretching & Mobility', 'All levels', 'Explore comfortable ranges of motion and improve mobility.'],
    ['self-defense', 'Self-Defense', 'All levels', 'Build awareness and confidence in a supervised setting.'],
    ['breathing', 'Breathing & Focus', 'All levels', 'Develop concentration through guided breathing practice.'],
    ['kids-development', 'Kids Development', 'Children', 'Develop coordination and confidence through structured activities.'],
    ['well-being', 'Mind & Well-Being', 'All levels', 'Build mindful habits through calm, guided practice.'],
  ],
};

export const classes = [
  { id: 'karate', title: 'Karate Classes', tagline: 'Shotokan Karate Training', image: media.karate, detail: media.dojo, description: 'Traditional Shotokan Karate training for children, youth and adults.', benefits: ['Authentic Shotokan syllabus', 'Discipline, focus and confidence', 'Beginners through advanced'] },
  { id: 'yoga', title: 'Yoga Classes', tagline: 'Mind, Body & Balance', image: media.outdoor, detail: media.yoga, description: 'Develop flexibility, strength and balance through guided yoga practice.', benefits: ['Flexibility and mobility', 'Focus and stress management', 'Welcoming to all levels'] },
  { id: 'other', title: 'Wickramagalle Sports Academy', tagline: 'Kandana, Sri Lanka', image: image('wickramagalle-sports-academy'), detail: image('wickramagalle-sports-academy'), description: 'Explore classes and enquire about training at Wickramagalle Sports Academy in Kandana.', benefits: [] },
  { id: 'knuckle-craft-combat-academy', title: 'Knuckle Craft Combat Academy', tagline: 'Combat Sports Training', image: image('knuckle-craft-combat-academy'), detail: image('knuckle-craft-combat-academy'), description: 'Enquire about classes at Knuckle Craft Combat Academy, led by Priyan Miditha Wickramagalle.', benefits: [] },
  { id: 'bodycombat-hiit', title: 'BODYCOMBAT HIIT', tagline: 'High-Intensity Combat-Inspired Training', image: image('bodycombat-hiit'), detail: image('bodycombat-hiit'), description: 'High-intensity, combat-inspired fitness training at Wickramagalle Sports Academy.', benefits: ['Burn Calories', 'Build Stamina', 'Improve Fitness', 'Boost Strength'] },
];

const classListingIds = [
  'karate',
  'yoga',
  // 'other', // Wickramagalle Sports Academy
  // 'knuckle-craft-combat-academy',
  // 'bodycombat-hiit',
];

export const classListings = classes.filter(({id}) => classListingIds.includes(id));

export function classHref(id: string) {
  return `/classes/${id === 'other' ? 'wickramagalle-sports-academy' : id}`;
}

export const gallery: { title: string; src?: string; contain?: boolean }[] = [
  {title:'Karate Training',src:media.karate},
  {title:'Karate Dojo Practice',src:media.dojo},
  {title:'Yoga Training',src:media.yoga},
  {title:'Outdoor Yoga Practice',src:media.outdoor},
  {title:'Seikenkai Association Patch',src:image('gallery/photo-1')},
  {title:'Embroidered Seikenkai Kanji',src:image('gallery/photo-2')},
  {title:'Nilantha Wickramagalle Karate Poster',src:image('gallery/photo-3')},
  {title:'Formal Portrait',src:image('gallery/photo-4')},
  {title:'Karate Uniform and Black Belt',src:image('gallery/photo-5')},
  {title:'Dojo Portrait in Black and White',src:image('gallery/photo-6')},
  {title:'Karate Uniform with Sri Lankan Flag',src:image('gallery/photo-7')},
  {title:'2019 Karate Championship',src:image('gallery/photo-8')},
  {title:'Nippon Shotokan Karate-do Federation',src:image('gallery/nippon-shotokan-karate-do-federation'),contain:true},
  {title:'Uechi-ryū Karate Grand Master',src:image('gallery/uechi-ryu-karate-grand-master'),contain:true},
  {title:'World Championship as a Karate Judge',src:image('gallery/world-championship-karate-judge'),contain:true},
  {title:'Karate Competitors and Official',src:image('gallery/karate-competitors-and-official'),contain:true},
  {title:'NSKF Shotokan Emblem',src:image('gallery/nskf-shotokan-emblem'),contain:true},
  {title:'Zhou Zhihe and Uechi Kanbun',src:image('gallery/zhou-zhihe-and-uechi-kanbun'),contain:true},
];

export const videos: {title: string; src?: string; embed?: string; thumbnail?: string; duration?: string }[] = [
  {title:'Seikenkai Karate Video',src:'/videos/seikenkai-clip.mp4',thumbnail:media.logo},
  {title:'Japan Shotokan karate do Seikenkai Sri lanka',src:'/videos/japan-shotokan-karate-do-seikenkai-sri-lanka.mp4',thumbnail:media.logo},
];

export const documents: { title: string; href?: string }[] = ['Complete Syllabus', 'Kihon Syllabus', 'Kata Syllabus', 'Kumite Guidelines', 'Belt Requirements', 'Official Rules'].map(title => ({ title }));
export const syllabus = [
  ['Overview', 'Progress from foundational movements and etiquette to more demanding forms and supervised partner practice.'],
  ['Kihon', 'Fundamentals develop posture, balance and coordination through repeated practice.'],
  ['Kata', 'Forms give students a sequence in which to develop timing, rhythm and consistent movement.'],
  ['Kumite', 'Supervised sparring develops timing, distance awareness and control with a partner.'],
  ['Belt Levels & Requirements', 'Grading typically considers technical consistency, control, etiquette and readiness for the next level.'],
];
export const belts = [
  { grade: '9th Kyu', color: 'white', background: '#f9faeb', text: '#15171b' },
  { grade: '8th Kyu', color: 'yellow', background: '#e7df0d', text: '#15171b' },
  { grade: '7th Kyu', color: 'orange', background: '#f96004', text: '#15171b' },
  { grade: '6th Kyu', color: 'green', background: '#08c806', text: '#15171b' },
  { grade: '5th Kyu', color: 'blue', background: '#3630f2', text: '#fff' },
  { grade: '4th Kyu', color: 'purple', background: '#94078d', text: '#fff' },
  { grade: '3rd Kyu', color: 'brown', background: '#8b5834', text: '#fff' },
  { grade: '2nd Kyu', color: 'brown', background: '#8b5834', text: '#fff' },
  { grade: '1st Kyu', color: 'brown', background: '#8b5834', text: '#fff' },
  { grade: '1st Dan', color: 'black', background: '#080a05', text: '#fff' },
];
export const rules = [
  ['Respect', 'Treat instructors and fellow students with courtesy in and out of the dojo.'],
  ['Proper Uniform', 'Wear a clean karate uniform and the appropriate belt.'],
  ['Be Punctual', 'Arrive early enough to prepare before training begins.'],
  ['Discipline', 'Listen carefully, stay focused and practise with care.'],
  ['Safety First', 'Follow instructor directions and report injuries or unsafe conditions.'],
  ['No Distractions', 'Silence phones and give your training partners your full attention.'],
  ['Dojo Etiquette', 'Follow your instructor’s guidance when entering, leaving and training in the dojo.'],
  ['Healthy Habits', 'Hydrate, rest when needed and train within your limits.'],
  ['Represent Seikenkai', 'Demonstrate courtesy and responsibility when representing the association.'],
];
export const pages = {
  '/': 'Home', '/classes': 'Classes', '/classes/karate': 'Karate Classes', '/classes/yoga': 'Yoga Classes',
  '/classes/wickramagalle-sports-academy': 'Wickramagalle Sports Academy', '/classes/knuckle-craft-combat-academy': 'Knuckle Craft Combat Academy',
  '/classes/bodycombat-hiit': 'BODYCOMBAT HIIT',
  '/resources': 'Resources', '/resources/syllabus': 'Syllabus',
  '/resources/rules': 'Rules', '/registration': 'Registration', '/contact': 'Contact Us',
};
export type Route = keyof typeof pages;
