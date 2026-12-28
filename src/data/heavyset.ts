export const DISCIPLINES = [
  "STRENGTH",
  "BOXING",
  "HIIT",
  "POWERLIFTING",
  "KICKBOXING",
  "MOBILITY",
  "CONDITIONING",
  "OPEN GYM",
] as const;

export const STATS = [
  { value: "24/7", label: "OPEN GYM, EVERY DAY" },
  { value: "60+", label: "COACHED CLASSES A WEEK" },
  { value: "3", label: "LOCATIONS, ONE MEMBERSHIP" },
  { value: "4.9", label: "AVERAGE MEMBER RATING" },
] as const;

export interface ProgramItem {
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  theme: "dark" | "volt" | "orange" | "bone";
  stickyTop: number;
}

export const PROGRAMS: ProgramItem[] = [
  {
    number: "PROGRAM 01",
    title: "STRENGTH",
    description:
      "Barbell basics to powerlifting meets. Progressive programs that add kilos every block.",
    ctaLabel: "Try a class",
    ctaHref: "/contact",
    image: "/images/program-strength.jpg",
    imageWidth: 1600,
    imageHeight: 1067,
    imageAlt: "Loaded barbell with bumper plates and dumbbell rack",
    theme: "dark",
    stickyTop: 100,
  },
  {
    number: "PROGRAM 02",
    title: "BOXING",
    description:
      "Pads, bags and partner drills. Real technique, real conditioning, zero ego.",
    ctaLabel: "Try a class",
    ctaHref: "/contact",
    image: "/images/program-boxing.jpg",
    imageWidth: 1600,
    imageHeight: 1070,
    imageAlt: "Boxer sparring and shadowboxing inside the ring",
    theme: "volt",
    stickyTop: 128,
  },
  {
    number: "PROGRAM 03",
    title: "HIIT",
    description:
      "Forty-five minutes, heart rate through the roof. Rowers, sleds, ropes and kettlebells.",
    ctaLabel: "Try a class",
    ctaHref: "/contact",
    image: "/images/program-hiit.jpg",
    imageWidth: 1600,
    imageHeight: 1067,
    imageAlt: "High intensity group conditioning session with resistance bands",
    theme: "orange",
    stickyTop: 156,
  },
  {
    number: "PROGRAM 04",
    title: "OPEN GYM",
    description:
      "Racks, platforms and cardio 24/7. Your plan, our equipment, no waiting for a bench.",
    ctaLabel: "Try a class",
    ctaHref: "/contact",
    image: "/images/program-opengym.jpg",
    imageWidth: 1600,
    imageHeight: 1067,
    imageAlt: "Open gym floor with squat racks and turf lane",
    theme: "bone",
    stickyTop: 184,
  },
];

export interface CoachItem {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  years: number;
  quote: string;
  bio: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
}

export const COACHES: CoachItem[] = [
  {
    slug: "marcus-reid",
    name: "MARCUS REID",
    role: "Head Coach",
    specialty: "STRENGTH & POWERLIFTING",
    years: 12,
    quote: "Strength is a skill. We train it like one.",
    bio: [
      "Marcus has spent 12 years coaching everyone from first-timers to national-level athletes. Programs are simple, measurable and built around how you actually live.",
      "Expect clear cues, honest feedback and a plan that adapts every four weeks based on your numbers.",
    ],
    image: "/images/coach-marcus.jpg",
    imageWidth: 900,
    imageHeight: 1288,
  },
  {
    slug: "nia-okafor",
    name: "NIA OKAFOR",
    role: "Boxing Coach",
    specialty: "BOXING & CONDITIONING",
    years: 9,
    quote: "Hands up, chin down, keep moving.",
    bio: [
      "Nia has spent 9 years coaching everyone from first-timers to national-level athletes. Programs are simple, measurable and built around how you actually live.",
      "Expect clear cues, honest feedback and a plan that adapts every four weeks based on your numbers.",
    ],
    image: "/images/coach-nia.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "leo-brandt",
    name: "LEO BRANDT",
    role: "Performance Coach",
    specialty: "SPEED & ATHLETIC TRAINING",
    years: 8,
    quote: "Fast is trained, not born.",
    bio: [
      "Leo has spent 8 years coaching everyone from first-timers to national-level athletes. Programs are simple, measurable and built around how you actually live.",
      "Expect clear cues, honest feedback and a plan that adapts every four weeks based on your numbers.",
    ],
    image: "/images/coach-leo.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "sara-vu",
    name: "SARA VU",
    role: "Combat Coach",
    specialty: "KICKBOXING & HIIT",
    years: 7,
    quote: "The hardest round is the one you finish.",
    bio: [
      "Sara has spent 7 years coaching everyone from first-timers to national-level athletes. Programs are simple, measurable and built around how you actually live.",
      "Expect clear cues, honest feedback and a plan that adapts every four weeks based on your numbers.",
    ],
    image: "/images/coach-sara.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "theo-marsh",
    name: "THEO MARSH",
    role: "Hypertrophy Coach",
    specialty: "BODYBUILDING & NUTRITION",
    years: 10,
    quote: "Progress lives in the boring sets.",
    bio: [
      "Theo has spent 10 years coaching everyone from first-timers to national-level athletes. Programs are simple, measurable and built around how you actually live.",
      "Expect clear cues, honest feedback and a plan that adapts every four weeks based on your numbers.",
    ],
    image: "/images/coach-theo.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "ava-lindqvist",
    name: "AVA LINDQVIST",
    role: "Mobility Coach",
    specialty: "MOBILITY & RECOVERY",
    years: 6,
    quote: "Move well first, then move heavy.",
    bio: [
      "Ava has spent 6 years coaching everyone from first-timers to national-level athletes. Programs are simple, measurable and built around how you actually live.",
      "Expect clear cues, honest feedback and a plan that adapts every four weeks based on your numbers.",
    ],
    image: "/images/coach-ava.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  ctaLabel: string;
  featured: boolean;
  features: string[];
}

export const PLANS: MembershipPlan[] = [
  {
    id: "basic",
    name: "BASIC",
    price: "$39",
    period: "per month",
    description: "Open gym access at one location, any hour of the day.",
    ctaLabel: "Join Basic",
    featured: false,
    features: [
      "24/7 open gym access",
      "1 location",
      "Locker room & showers",
      "App workout library",
    ],
  },
  {
    id: "pro",
    name: "PRO",
    price: "$79",
    period: "per month",
    description:
      "Unlimited classes, every location and a coach in your corner.",
    ctaLabel: "Join Pro",
    featured: true,
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "All 3 locations",
      "Monthly coach check-in",
      "Body composition scan",
    ],
  },
  {
    id: "elite",
    name: "ELITE",
    price: "$149",
    period: "per month",
    description: "One-to-one coaching with a plan built around you.",
    ctaLabel: "Join Elite",
    featured: false,
    features: [
      "Everything in Pro",
      "8 personal sessions / month",
      "Custom nutrition plan",
      "Recovery room access",
      "Free guest passes",
    ],
  },
];

export const COMPARISON_ROWS = [
  { feature: "24/7 open gym", basic: "✓", pro: "✓", elite: "✓" },
  { feature: "Locations", basic: "1", pro: "All 3", elite: "All 3" },
  { feature: "Group classes", basic: "—", pro: "Unlimited", elite: "Unlimited" },
  { feature: "Coach check-in", basic: "—", pro: "Monthly", elite: "Weekly" },
  { feature: "Personal sessions", basic: "—", pro: "—", elite: "8 / month" },
  { feature: "Nutrition plan", basic: "—", pro: "—", elite: "✓" },
  { feature: "Recovery room", basic: "—", pro: "—", elite: "✓" },
  { feature: "Guest passes", basic: "—", pro: "1 / month", elite: "4 / month" },
] as const;

export const REVIEWS = [
  {
    quote: "Lost 14 kilos and found a deadlift I did not know I had.",
    author: "Jordan, member since 2023",
  },
  {
    quote: "The coaches actually remember your name and your PRs.",
    author: "Priya, Pro member",
  },
  {
    quote: "Best boxing classes in the city. Not close.",
    author: "Sam, Elite member",
  },
  {
    quote: "I came for the 24/7 access and stayed for the people.",
    author: "Mia, member since 2022",
  },
  {
    quote: "Programming that works. Six months, three PRs.",
    author: "Luis, Pro member",
  },
] as const;

export const FAQS = [
  {
    question: "Do I need to sign a long contract?",
    answer:
      "No. Every membership is month to month. Cancel any time from your account, no questions asked.",
  },
  {
    question: "Can I try a class before I join?",
    answer:
      "Yes. Your first class is free. Book a trial on the contact page and a coach will meet you at the door.",
  },
  {
    question: "I am a complete beginner. Is that okay?",
    answer:
      "Absolutely. Every class has scaled options and coaches walk you through the movements before you start.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "Open gym runs 24/7 for members. Staffed hours and classes run from 6am to 10pm every day.",
  },
  {
    question: "Is there parking and are there showers?",
    answer:
      "All three locations have free parking, lockers, towels and full shower rooms.",
  },
] as const;

export interface ScheduleClass {
  id: string;
  time: string;
  name: string;
  coach: string;
  category: "STRENGTH" | "BOXING" | "HIIT" | "RECOVERY" | "ATHLETIC";
  room: string;
  dayGroup: "power" | "speed" | "weekend";
}

export const SCHEDULE_TABS = [
  { id: "power", days: "MON · WED · FRI", label: "POWER DAYS" },
  { id: "speed", days: "TUE · THU", label: "SPEED DAYS" },
  { id: "weekend", days: "SAT · SUN", label: "WEEKEND" },
] as const;

export const CLASS_SCHEDULES: ScheduleClass[] = [
  // Power days
  {
    id: "p-1",
    time: "06:00",
    name: "Strength Foundations",
    coach: "Marcus Reid",
    category: "STRENGTH",
    room: "FLOOR A",
    dayGroup: "power",
  },
  {
    id: "p-2",
    time: "07:15",
    name: "Boxing Basics",
    coach: "Nia Okafor",
    category: "BOXING",
    room: "RING",
    dayGroup: "power",
  },
  {
    id: "p-3",
    time: "12:00",
    name: "Lunch HIIT 30",
    coach: "Sara Vu",
    category: "HIIT",
    room: "FLOOR B",
    dayGroup: "power",
  },
  {
    id: "p-4",
    time: "17:30",
    name: "Powerlifting Club",
    coach: "Marcus Reid",
    category: "STRENGTH",
    room: "PLATFORMS",
    dayGroup: "power",
  },
  {
    id: "p-5",
    time: "18:45",
    name: "Fight Conditioning",
    coach: "Sara Vu",
    category: "HIIT",
    room: "RING",
    dayGroup: "power",
  },
  {
    id: "p-6",
    time: "20:00",
    name: "Mobility Flow",
    coach: "Ava Lindqvist",
    category: "RECOVERY",
    room: "STUDIO",
    dayGroup: "power",
  },
  // Speed days
  {
    id: "s-1",
    time: "06:00",
    name: "Sprint & Sled",
    coach: "Leo Brandt",
    category: "ATHLETIC",
    room: "TURF",
    dayGroup: "speed",
  },
  {
    id: "s-2",
    time: "07:15",
    name: "Kettlebell Grind",
    coach: "Theo Marsh",
    category: "STRENGTH",
    room: "FLOOR A",
    dayGroup: "speed",
  },
  {
    id: "s-3",
    time: "12:00",
    name: "Express Boxing",
    coach: "Nia Okafor",
    category: "BOXING",
    room: "RING",
    dayGroup: "speed",
  },
  {
    id: "s-4",
    time: "17:30",
    name: "Hypertrophy Lab",
    coach: "Theo Marsh",
    category: "STRENGTH",
    room: "FLOOR A",
    dayGroup: "speed",
  },
  {
    id: "s-5",
    time: "18:45",
    name: "Kickboxing",
    coach: "Sara Vu",
    category: "BOXING",
    room: "RING",
    dayGroup: "speed",
  },
  {
    id: "s-6",
    time: "20:00",
    name: "Open Sparring",
    coach: "Nia Okafor",
    category: "BOXING",
    room: "RING",
    dayGroup: "speed",
  },
  // Weekend
  {
    id: "w-1",
    time: "08:00",
    name: "Team WOD",
    coach: "Leo Brandt",
    category: "HIIT",
    room: "FLOOR B",
    dayGroup: "weekend",
  },
  {
    id: "w-2",
    time: "09:30",
    name: "Barbell Clinic",
    coach: "Marcus Reid",
    category: "STRENGTH",
    room: "PLATFORMS",
    dayGroup: "weekend",
  },
  {
    id: "w-3",
    time: "11:00",
    name: "Boxing Bootcamp",
    coach: "Nia Okafor",
    category: "BOXING",
    room: "RING",
    dayGroup: "weekend",
  },
  {
    id: "w-4",
    time: "13:00",
    name: "Mobility & Sauna",
    coach: "Ava Lindqvist",
    category: "RECOVERY",
    room: "RECOVERY ROOM",
    dayGroup: "weekend",
  },
];

export const LOCATIONS = [
  { city: "BROOKLYN", address: "212 Kent Ave · 24/7", value: "Brooklyn" },
  { city: "AUSTIN", address: "901 E 6th St · 24/7", value: "Austin" },
  { city: "LOS ANGELES", address: "1450 Sunset Blvd · 24/7", value: "Los Angeles" },
] as const;
