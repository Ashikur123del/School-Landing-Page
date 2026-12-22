/* ---------- ABOUT ---------- */
export type AboutStatType = 'students' | 'teachers' | 'eiin' | 'smart';

export interface AboutStat {
  value: string;
  label: string;
  type: AboutStatType;
  color: string;
  border: string;
}

export interface AboutContent {
  bannerImage: string;
  stats: AboutStat[];
  highlights: string[];
  principal: {
    name: string;
    designation: string;
    image: string;
    message: string;
  };
  mission: {
    title: string;
    description: string;
  };
  vision: {
    title: string;
    description: string;
  };
}

export const ABOUT_DEFAULT: AboutContent = {
  bannerImage: '/assets/about-3.jpeg',
  stats: [
    {
      value: '1,500+',
      label: 'শিক্ষার্থী',
      type: 'students',
      color: 'bg-blue-100 text-blue-700',
      border: 'border-t-blue-600',
    },
    {
      value: '70+',
      label: 'অভিজ্ঞ শিক্ষক',
      type: 'teachers',
      color: 'bg-emerald-100 text-emerald-700',
      border: 'border-t-emerald-500',
    },
    {
      value: '108451',
      label: 'EIIN Number',
      type: 'eiin',
      color: 'bg-amber-100 text-amber-700',
      border: 'border-t-amber-400',
    },
    {
      value: 'Smart',
      label: 'ডিজিটাল ব্যবস্থাপনা',
      type: 'smart',
      color: 'bg-indigo-100 text-indigo-700',
      border: 'border-t-indigo-500',
    },
  ],
  highlights: [
    'নিয়মিত ক্লাস মনিটরিং ও একাডেমিক অগ্রগতির প্রতিবেদন',
    'শিক্ষকদের জন্য ডিজিটাল পোর্টাল ও মোবাইল অ্যাপ সুবিধা',
    'নিরাপদ ক্যাম্পাস ও শিক্ষার্থীবান্ধব পরিবেশ',
    'অভিভাবকদের সাথে নিয়মিত যোগাযোগ ও সমন্বয়',
    'স্বচ্ছ প্রশাসনিক কার্যক্রম ও শিক্ষার্থী মূল্যায়ন',
    'সহশিক্ষা কার্যক্রম ও প্রতিভা বিকাশের সুযোগ',
  ],
  principal: {
    name: 'প্রধান শিক্ষকের নাম',
    designation: 'অধ্যক্ষ / প্রধান শিক্ষক',
    image: '/assets/principal.jpg',
    message:
      'শিক্ষা একটি জাতির উন্নতির মূল ভিত্তি। আমাদের লক্ষ্য শুধু শিক্ষার্থীদের পাঠ্যবইয়ের জ্ঞান প্রদান নয়, বরং তাদের নৈতিকতা, শৃঙ্খলা, সৃজনশীলতা ও নেতৃত্বের গুণাবলিতে সমৃদ্ধ করে গড়ে তোলা। আমরা একটি সুন্দর ও আধুনিক শিক্ষার পরিবেশ নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ।',
  },
  mission: {
    title: 'আমাদের লক্ষ্য',
    description:
      'প্রত্যেক শিক্ষার্থীর সুপ্ত প্রতিভা বিকশিত করে তাদের যুগোপযোগী জ্ঞান, নৈতিকতা ও আত্মবিশ্বাসে সমৃদ্ধ করা, যাতে তারা ভবিষ্যতের চ্যালেঞ্জ মোকাবিলায় সক্ষম হয়।',
  },
  vision: {
    title: 'আমাদের রূপকল্প',
    description:
      'একটি আধুনিক, স্বচ্ছ ও মানবিক শিক্ষাপ্রতিষ্ঠান হিসেবে নিজেদের প্রতিষ্ঠিত করা, যা মানসম্মত শিক্ষার মাধ্যমে সমাজ ও দেশের উন্নয়নে ভূমিকা রাখবে।',
  },
};

/* ---------- MISSION & VISION ---------- */
export interface MissionVisionContent {
  bannerImage: string;
  mission: {
    title: string;
    subtitle: string;
    description: string;
    points: string[];
  };
  vision: {
    title: string;
    subtitle: string;
    description: string;
    points: string[];
  };
  values: {
    title: string;
    description: string;
    color: string;
  }[];
  goals: {
    no: string;
    title: string;
    description: string;
  }[];
}

export const MISSION_VISION_DEFAULT: MissionVisionContent = {
  bannerImage: '/assets/about-3.jpeg',
  mission: {
    title: 'আমাদের লক্ষ্য',
    subtitle: 'Our Mission',
    description:
      'প্রত্যেক শিক্ষার্থীর সুপ্ত প্রতিভা বিকশিত করে তাদের যুগোপযোগী জ্ঞান, নৈতিকতা ও আত্মবিশ্বাসে সমৃদ্ধ করা, যাতে তারা ভবিষ্যতের চ্যালেঞ্জ মোকাবিলায় সক্ষম হয়।',
    points: [
      'মানসম্মত ও যুগোপযোগী শিক্ষা নিশ্চিত করা',
      'নৈতিক মূল্যবোধ ও শৃঙ্খলাবোধ গড়ে তোলা',
      'প্রতিটি শিক্ষার্থীর স্বতন্ত্র প্রতিভার বিকাশ ঘটানো',
    ],
  },
  vision: {
    title: 'আমাদের রূপকল্প',
    subtitle: 'Our Vision',
    description:
      'একটি আধুনিক, স্বচ্ছ ও মানবিক শিক্ষাপ্রতিষ্ঠান হিসেবে নিজেদের প্রতিষ্ঠিত করা, যা মানসম্মত শিক্ষার মাধ্যমে সমাজ ও দেশের উন্নয়নে ভূমিকা রাখবে।',
    points: [
      'আধুনিক ও প্রযুক্তিনির্ভর শিক্ষা ব্যবস্থা গড়ে তোলা',
      'স্বচ্ছ ও জবাবদিহিমূলক প্রশাসন নিশ্চিত করা',
      'সমাজ ও দেশের জন্য দক্ষ সুনাগরিক তৈরি করা',
    ],
  },
  values: [
    {
      title: 'নৈতিকতা',
      description: 'সততা, শ্রদ্ধা ও দায়িত্ববোধ আমাদের প্রতিটি কাজের ভিত্তি।',
      color: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'শ্রেষ্ঠত্ব',
      description: 'পাঠদান ও মূল্যায়নে সবসময় সর্বোচ্চ মান বজায় রাখার চেষ্টা।',
      color: 'bg-amber-100 text-amber-700',
    },
    {
      title: 'সৃজনশীলতা',
      description: 'নতুন চিন্তা, কৌতূহল ও উদ্ভাবনী মনোভাবকে উৎসাহিত করা।',
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      title: 'সহযোগিতা',
      description: 'শিক্ষক, শিক্ষার্থী ও অভিভাবকের পারস্পরিক সহযোগিতায় এগিয়ে চলা।',
      color: 'bg-indigo-100 text-indigo-700',
    },
    {
      title: 'মানবিকতা',
      description: 'প্রত্যেকের প্রতি সহমর্মিতা ও সম্মান নিয়ে একটি উষ্ণ পরিবেশ গড়ে তোলা।',
      color: 'bg-rose-100 text-rose-700',
    },
    {
      title: 'আধুনিকতা',
      description: 'ডিজিটাল ব্যবস্থাপনা ও নতুন প্রযুক্তির সঠিক ব্যবহার।',
      color: 'bg-teal-100 text-teal-700',
    },
  ],
  goals: [
    {
      no: '০১',
      title: 'একাডেমিক উৎকর্ষ',
      description: 'নিয়মিত ক্লাস, মূল্যায়ন ও অগ্রগতি প্রতিবেদনের মাধ্যমে শিক্ষার মানোন্নয়ন।',
    },
    {
      no: '০২',
      title: 'চরিত্র গঠন',
      description: 'শৃঙ্খলা, নৈতিকতা ও নেতৃত্বের গুণাবলি বিকাশে বিশেষ গুরুত্ব প্রদান।',
    },
    {
      no: '০৩',
      title: 'সহশিক্ষা কার্যক্রম',
      description: 'খেলাধুলা, সংস্কৃতি ও বিভিন্ন প্রতিযোগিতার মাধ্যমে প্রতিভার প্রকাশ।',
    },
    {
      no: '০৪',
      title: 'ডিজিটাল ব্যবস্থাপনা',
      description: 'শিক্ষক, শিক্ষার্থী ও অভিভাবকের জন্য সহজ ও স্বচ্ছ ডিজিটাল সেবা।',
    },
    {
      no: '০৫',
      title: 'নিরাপদ পরিবেশ',
      description: 'শিক্ষার্থীবান্ধব, নিরাপদ ও সুশৃঙ্খল ক্যাম্পাস নিশ্চিত করা।',
    },
  ],
};

/* ---------- INFRASTRUCTURE ---------- */
export interface FacilityItem {
  title: string;
  tag: string;
  description: string;
  image: string;
  badgeClass: string;
}

export interface PageStatItem {
  value: string;
  label: string;
  bgClass: string;
  textClass: string;
}

export interface InfrastructureContent {
  bannerImage: string;
  stats: PageStatItem[];
  facilities: FacilityItem[];
  safetyPoints: string[];
}

export const INFRASTRUCTURE_DEFAULT: InfrastructureContent = {
  bannerImage:
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80',
  stats: [
    {
      value: '25+',
      label: 'আধুনিক শ্রেণিকক্ষ',
      bgClass: 'bg-blue-50/70',
      textClass: 'text-blue-700',
    },
    {
      value: '04',
      label: 'বিজ্ঞান ও আইসিটি ল্যাব',
      bgClass: 'bg-emerald-50/70',
      textClass: 'text-emerald-700',
    },
    {
      value: '3,500+',
      label: 'লাইব্রেরি বই ও রেফারেন্স',
      bgClass: 'bg-amber-50/80',
      textClass: 'text-amber-700',
    },
    {
      value: '24/7',
      label: 'সিসিটিভি ও ক্যাম্পাস নিরাপত্তা',
      bgClass: 'bg-indigo-50/70',
      textClass: 'text-indigo-700',
    },
  ],
  facilities: [
    {
      title: 'শ্রেণিকক্ষ ও স্মার্ট কক্ষ',
      tag: 'Academic Space',
      description:
        'পর্যাপ্ত আলো-বাতাস, সুশৃঙ্খল আসন ব্যবস্থা এবং প্রয়োজনীয় মাল্টিমিডিয়া উপকরণসহ পাঠদানের উপযোগী শ্রেণিকক্ষ।',
      image:
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: 'বিজ্ঞানাগার (Science Lab)',
      tag: 'Practical Lab',
      description:
        'পদার্থ, রসায়ন ও জীববিজ্ঞানের ব্যবহারিক ক্লাস পরিচালনার জন্য প্রয়োজনীয় যন্ত্রপাতি ও নিরাপত্তা ব্যবস্থাসহ ল্যাব।',
      image:
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: 'কম্পিউটার ও আইসিটি ল্যাব',
      tag: 'ICT & Digital',
      description:
        'শিক্ষার্থীদের ব্যবহারিক তথ্য ও যোগাযোগ প্রযুক্তি চর্চার জন্য কম্পিউটার ও নেটওয়ার্ক সুবিধাসম্পন্ন আধুনিক ল্যাব।',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      title: 'সমৃদ্ধ লাইব্রেরি',
      tag: 'Knowledge Hub',
      description:
        'পাঠ্যবই, রেফারেন্স বই, বিজ্ঞান ও সাধারণ জ্ঞানের বই এবং নিয়মিত পাঠের উপযোগী শান্ত পরিবেশ।',
      image:
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      title: 'খেলার মাঠ ও সহশিক্ষা প্রাঙ্গণ',
      tag: 'Sports & Culture',
      description:
        'নিয়মিত শারীরিক চর্চা, খেলাধুলা, বার্ষিক ক্রীড়া ও সাংস্কৃতিক আয়োজনের জন্য উন্মুক্ত ও সুপরিসর প্রাঙ্গণ।',
      image:
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    },
    {
      title: 'নিরাপত্তা, পানি ও স্বাস্থ্য সুবিধা',
      tag: 'Safety & Hygiene',
      description:
        'সার্বক্ষণিক সিসিটিভি নজরদারি, বিশুদ্ধ খাবার পানি, পৃথক ওয়াশরুম এবং প্রাথমিক চিকিৎসা সহায়তা ব্যবস্থা।',
      image:
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    },
  ],
  safetyPoints: [
    'প্রধান ফটক ও গুরুত্বপূর্ণ পয়েন্টে সিসিটিভি মনিটরিং এবং দায়িত্বপ্রাপ্ত নিরাপত্তা কর্মী',
    'শিক্ষার্থীদের জন্য বিশুদ্ধ খাবার পানি ও নিয়মিত পরিচ্ছন্ন ওয়াশরুম ব্যবস্থা',
    'কমন রুম ও জরুরি প্রয়োজনে প্রাথমিক চিকিৎসা (First-Aid) সহায়তা',
    'ডিজিটাল নোটিশ ও ম্যানেজমেন্ট সিস্টেমের মাধ্যমে দ্রুত প্রশাসনিক সমন্বয়',
  ],
};

/* ---------- CURRICULUM ---------- */
export type CurriculumStage = 'all' | 'primary-junior' | 'secondary' | 'higher-secondary';

export interface AcademicProgram {
  id: string;
  stage: Exclude<CurriculumStage, 'all'>;
  stageLabel: string;
  title: string;
  classes: string;
  summary: string;
  coreSubjects: string[];
  streams?: string[];
  badgeClass: string;
}

export interface CurriculumContent {
  bannerImage: string;
  stats: PageStatItem[];
  programs: AcademicProgram[];
  assessmentGuidelines: string[];
}

export const CURRICULUM_DEFAULT: CurriculumContent = {
  bannerImage:
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80',
  stats: [
    {
      value: '03',
      label: 'শিক্ষা স্তর (Primary, SSC, HSC)',
      bgClass: 'bg-blue-50/70',
      textClass: 'text-blue-700',
    },
    {
      value: '03',
      label: 'কলেজ শাখা (বিজ্ঞান, মানবিক, ব্যবসায়)',
      bgClass: 'bg-emerald-50/70',
      textClass: 'text-emerald-700',
    },
    {
      value: 'ICT + Lab',
      label: 'তত্ত্ব ও ব্যবহারিক সমন্বয়',
      bgClass: 'bg-amber-50/80',
      textClass: 'text-amber-700',
    },
    {
      value: 'Regular',
      label: 'ধারাবাহিক মূল্যায়ন ও পরীক্ষা',
      bgClass: 'bg-indigo-50/70',
      textClass: 'text-indigo-700',
    },
  ],
  programs: [
    {
      id: 'primary-junior',
      stage: 'primary-junior',
      stageLabel: 'Foundational Stage',
      title: 'প্রাথমিক ও জুনিয়র পর্যায়',
      classes: 'শ্রেণি: প্রথম – অষ্টম',
      summary:
        'ভিত্তিমূলক পঠন-পাঠন, শুদ্ধ উচ্চারণ, গাণিতিক যুক্তি, নৈতিকতা এবং সৃজনশীল বিকাশের ওপর বিশেষ গুরুত্ব দেওয়া হয়।',
      coreSubjects: [
        'বাংলা ও ইংরেজি ভাষা',
        'গণিত ও সাধারণ বিজ্ঞান',
        'বাংলাদেশ ও বিশ্বপরিচয়',
        'ধর্ম ও নৈতিক শিক্ষা',
        'চারুকারু, শারীরিক শিক্ষা ও ডিজিটাল দক্ষতা',
      ],
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'secondary',
      stage: 'secondary',
      stageLabel: 'Secondary (SSC)',
      title: 'মাধ্যমিক পর্যায় (নবম–দশম শ্রেণি)',
      classes: 'শ্রেণি: নবম – দশম (SSC)',
      summary:
        'জাতীয় শিক্ষাক্রম অনুযায়ী বাধ্যতামূলক বিষয়গুলোর পাশাপাশি শিক্ষার্থীদের আগ্রহ ও মেধা অনুযায়ী শাখাভিত্তিক পাঠদান ও বোর্ড পরীক্ষার প্রস্তুতি নেওয়া হয়।',
      coreSubjects: [
        'বাংলা, ইংরেজি ও গণিত',
        'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
        'বাংলাদেশ ও বিশ্বপরিচয়',
        'ধর্ম ও নৈতিক শিক্ষা',
        'শাখাভিত্তিক বিষয় ও ব্যবহারিক ক্লাস',
      ],
      streams: ['বিজ্ঞান বিভাগ', 'মানবিক বিভাগ', 'ব্যবসায় শিক্ষা বিভাগ'],
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'higher-secondary',
      stage: 'higher-secondary',
      stageLabel: 'Higher Secondary (HSC)',
      title: 'উচ্চ মাধ্যমিক পর্যায় (একাদশ–দ্বাদশ শ্রেণি)',
      classes: 'শ্রেণি: একাদশ – দ্বাদশ (HSC)',
      summary:
        'উচ্চশিক্ষা ও ক্যারিয়ার গঠনের উপযোগী গভীর বিষয়ভিত্তিক জ্ঞান, ল্যাবরেটরি প্র্যাকটিক্যাল, নিয়মিত মডেল টেস্ট ও গাইডলাইন প্রদান করা হয়।',
      coreSubjects: [
        'বাংলা ও ইংরেজি',
        'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
        'বিভাগীয় আবশ্যিক ও ঐচ্ছিক বিষয়সমূহ',
        'ব্যবহারিক পরীক্ষা ও ল্যাব ওয়ার্ক',
      ],
      streams: ['বিজ্ঞান বিভাগ', 'মানবিক বিভাগ', 'ব্যবসায় শিক্ষা বিভাগ'],
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
  ],
  assessmentGuidelines: [
    'নিয়মিত ক্লাস ওয়ার্ক (CW), হোম ওয়ার্ক (HW) এবং শ্রেণিকক্ষে অংশগ্রহণ মূল্যায়ন',
    'সাপ্তাহিক/মাসিক কুইজ, মডেল টেস্ট এবং নির্ধারিত সাময়িক পরীক্ষা',
    'বিজ্ঞান ও আইসিটি বিষয়ে নিয়মতান্ত্রিক ব্যবহারিক (Practical) মূল্যায়ন',
    'অভিভাবক-শিক্ষক সমন্বয়ের মাধ্যমে দুর্বল শিক্ষার্থীদের জন্য অতিরিক্ত সহায়তা',
  ],
};
