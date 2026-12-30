export type HomeSectionKey =
  | 'banner'
  | 'counter'
  | 'tutorial'
  | 'speach'
  | 'corner'
  | 'ourteacher'
  | 'management'
  | 'history'
  | 'statistics'
  | 'gallery'
  | 'hajira'
  | 'program'
  | 'follow'
  | 'event'
  | 'onlineclass'
  | 'fastival'
  | 'review';

export interface HomeSectionSetting {
  key: HomeSectionKey;
  label: string;
  visible: boolean;
  order: number;
  /** Empty string = keep the default style. */
  backgroundColor: string;
  /** Empty string = keep the default style. */
  textColor: string;
}

export interface HomeCounterContent {
  founded: number;
  campus: number;
  staff: number;
  students: number;
}

export interface HomeTutorialContent {
  badge: string;
  subtitle: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image: string;
}

export interface HomeSpeachCard {
  image: string;
  name: string;
  role: string;
  title: string;
  text: string;
  signature: string;
}

export interface HomeSpeachContent {
  heading: string;
  cards: HomeSpeachCard[];
}

export interface HomeCornerItem {
  title: string;
  image: string;
  link: string;
  iconBg: string;
}

export interface HomeCornerContent {
  heading: string;
  items: HomeCornerItem[];
}

export interface HomeTeacherItem {
  name: string;
  role: string;
  image: string;
}

export interface HomeTeacherContent {
  heading: string;
  teachers: HomeTeacherItem[];
  buttonText: string;
}

export interface HomeManagementMember {
  name: string;
  role: string;
  contact: string;
  image: string;
}

export interface HomeManagementContent {
  heading: string;
  members: HomeManagementMember[];
  buttonText: string;
}

export interface HomeHistoryContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  image: string;
}

export interface HomeStatisticsContent {
  heading: string;
  classes: { label: string; value: number }[];
}

export interface HomeHajiraContent {
  heading: string;
  total: number;
  present: number;
  absent: number;
}

export interface HomeProgramItem {
  title: string;
  image: string;
  points: string[];
}

export interface HomeProgramContent {
  heading: string;
  items: HomeProgramItem[];
}

export interface HomeFollowContent {
  heading: string;
  name: string;
  followers: string;
  title: string;
}

export interface HomeEventContent {
  heading: string;
  title: string;
  /** Date/time string, e.g. 2026-02-01T10:00:00. */
  date: string;
  label1: string;
  label2: string;
  linkText: string;
  link: string;
  highlight: string;
  image1: string;
  image2: string;
}

export interface HomeOnlineClassItem {
  title: string;
  image: string;
}

export interface HomeOnlineClassContent {
  heading: string;
  classes: HomeOnlineClassItem[];
}

export interface HomeFestivalContent {
  heading: string;
  title: string;
  channel: string;
  description: string;
  link: string;
  image: string;
  likes: string;
  comments: string;
  shares: string;
}

export interface HomeReviewItem {
  name: string;
  role: string;
  text: string;
  image: string;
  highlight: boolean;
}

export interface HomeReviewContent {
  badge: string;
  title: string;
  reviews: HomeReviewItem[];
}

export interface HomePageContent {
  counter: HomeCounterContent;
  tutorial: HomeTutorialContent;
  speach: HomeSpeachContent;
  corner: HomeCornerContent;
  ourteacher: HomeTeacherContent;
  management: HomeManagementContent;
  history: HomeHistoryContent;
  statistics: HomeStatisticsContent;
  hajira: HomeHajiraContent;
  program: HomeProgramContent;
  follow: HomeFollowContent;
  event: HomeEventContent;
  onlineclass: HomeOnlineClassContent;
  fastival: HomeFestivalContent;
  review: HomeReviewContent;
}

export interface HomePageData {
  sections: HomeSectionSetting[];
  content: HomePageContent;
}

export const HOME_SECTIONS_DEFAULT: HomeSectionSetting[] = [
  { key: 'banner', label: 'Banner Slider', visible: true, order: 1, backgroundColor: '', textColor: '' },
  { key: 'counter', label: 'School in Numbers', visible: true, order: 2, backgroundColor: '', textColor: '' },
  // { key: 'tutorial', label: 'How To Use / Tutorial', visible: true, order: 3, backgroundColor: '', textColor: '' },
  { key: 'speach', label: 'Management Speech', visible: true, order: 4, backgroundColor: '', textColor: '' },
  { key: 'corner', label: 'Educational Corner', visible: true, order: 5, backgroundColor: '', textColor: '' },
  // { key: 'ourteacher', label: 'Our Teacher', visible: true, order: 6, backgroundColor: '', textColor: '' },
  // { key: 'management', label: 'Managing Committee', visible: true, order: 7, backgroundColor: '', textColor: '' },
  // { key: 'history', label: 'Academy History', visible: true, order: 8, backgroundColor: '', textColor: '' },
  // { key: 'statistics', label: 'Class wise Students', visible: true, order: 9, backgroundColor: '', textColor: '' },
  { key: 'gallery', label: 'Gallery', visible: true, order: 10, backgroundColor: '', textColor: '' },
  // { key: 'hajira', label: 'Total Attendance', visible: true, order: 11, backgroundColor: '', textColor: '' },
  // { key: 'program', label: 'Upcoming Programs', visible: true, order: 12, backgroundColor: '', textColor: '' },
  // { key: 'follow', label: 'Follow Us', visible: true, order: 13, backgroundColor: '', textColor: '' },
  // { key: 'event', label: 'Events', visible: true, order: 14, backgroundColor: '', textColor: '' },
  // { key: 'onlineclass', label: 'Online Class', visible: true, order: 15, backgroundColor: '', textColor: '' },
  // { key: 'fastival', label: 'Festival', visible: true, order: 16, backgroundColor: '', textColor: '' },
  // { key: 'review', label: 'Reviews', visible: true, order: 17, backgroundColor: '', textColor: '' },
];

export const HOME_PAGE_DEFAULT: HomePageData = {
  sections: HOME_SECTIONS_DEFAULT,
  content: {
    counter: {
      founded: 1971,
      campus: 3,
      staff: 300,
      students: 8000,
    },
    tutorial: {
      badge: 'How To Use',
      subtitle: 'Have Questions?',
      title: 'Hosting Video Tutorials',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc mauris arcu. Lorem ipsum dolor sit amet.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc mauris arcu. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc mauris arcu.',
      buttonText: 'Learn More',
      buttonLink: '#',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=60',
    },
    speach: {
      heading: 'A.K. School and College in Management',
      cards: [
        {
          image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&q=80',
          name: 'মো: আতিকুর রহমান মিন্টু',
          role: 'সভাপতি',
          title: 'সভাপতি মহোদয়ের বাণী',
          text: 'একবিংশ শতাব্দীর চ্যালেঞ্জ মোকাবেলায় প্রথম সোপান হলো শিক্ষার্থী। সুশিক্ষা ছাড়া কোনো জাতি উন্নতি লাভ করতে পারে না। সুশিক্ষার মাধ্যমে তৈরি হয় সৎ, দেশপ্রেমিক ও মানবিক মূল্যবোধসম্পন্ন সুনাগরিক। সুশিক্ষা ছাড়া মানুষের মধ্যে দেশপ্রেম, মানবতা ও নৈতিক মূল্যবোধের বিকাশ ঘটানো সম্ভব নয়। একবিংশ শতাব্দীর চ্যালেঞ্জ মোকাবেলা করে দেশকে আধুনিক ও স্মার্ট বাংলাদেশ গড়ে তোলার ক্ষেত্রে যুগোপযোগী ও প্রযুক্তি নির্ভর শিক্ষার বিকল্প নেই।',
          signature: 'মো: আতিকুর রহমান মিন্টু (সভাপতি)\nএ.কে স্কুল এন্ড কলেজ',
        },
        {
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
          name: 'মোহাম্মদ সালাহ উদ্দিন',
          role: 'অধ্যক্ষ',
          title: 'অধ্যক্ষ মহোদয়ের বাণী',
          text: 'প্রিয় ছাত্র-ছাত্রী, শিক্ষক-শিক্ষিকা, ও সকল শিক্ষা প্রতিষ্ঠানের শুভানুধ্যায়ী। এ.কে. স্কুল এন্ড কলেজ এখন একটি নতুন শিখরে উপনীত হতে যাচ্ছে, এবং আমরা এখানে একটি নতুন বিশ্বের স্বপ্ন নির্মাণ করছি। একটি ডিজিটাল ও স্মার্ট ক্যাম্পাস। অমর একুশে একীভূত ও প্রযুক্তিপ্রযুক্ত প্রধান প্রতিষ্ঠান তৈরি করতে চলছে যাতে ছাত্র-ছাত্রীদের শিক্ষা প্রযুক্তির সাথে সহজ সম্পৃক্ত করা যায়। আমাদের উদ্দেশ্য হলো আধুনিক ও প্রযুক্তিপূর্ণ শিক্ষা পরিবেশ প্রদান করা।',
          signature: 'মোহাম্মদ সালাহ উদ্দিন (অধ্যক্ষ)\nএ.কে স্কুল এন্ড কলেজ',
        },
      ],
    },
    corner: {
      heading: 'A.K. School and College in Educatinal Corner',
      items: [
        {
          title: 'Class Routine',
          image: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
          link: '/routine',
          iconBg: 'bg-yellow-400',
        },
        {
          title: 'Exam Result',
          image: 'https://cdn-icons-png.flaticon.com/512/3588/3588658.png',
          link: '/result',
          iconBg: 'bg-red-500',
        },
        {
          title: 'Fees Info',
          image: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
          link: '#',
          iconBg: 'bg-yellow-400',
        },
        {
          title: 'Bkash Payment System',
          image: 'https://searchvectorlogo.com/wp-content/uploads/2020/02/bkash-logo-vector.png',
          link: '#',
          iconBg: 'bg-white',
        },
        {
          title: 'Nagad Payment System',
          image: 'https://download.logo.wine/logo/Nagad/Nagad-Logo.wine.png',
          link: '#',
          iconBg: 'bg-white',
        },
        {
          title: 'Apply Now',
          image: 'https://cdn-icons-png.flaticon.com/512/3588/3588658.png',
          link: '#',
          iconBg: 'bg-red-500',
        },
        {
          title: 'Admission Now',
          image: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
          link: '#',
          iconBg: 'bg-yellow-400',
        },
        {
          title: 'Notice',
          image: 'https://cdn-icons-png.flaticon.com/512/3588/3588658.png',
          link: '/notice',
          iconBg: 'bg-red-500',
        },
      ],
    },
    ourteacher: {
      heading: 'A.K. School and College in Our Teacher',
      teachers: [
        {
          name: 'Md Shuvo',
          role: 'Assistant Teacher',
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        },
        {
          name: 'Md Alvy',
          role: 'Professor',
          image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&q=80',
        },
        {
          name: 'Shohan Halder',
          role: 'Assistant Teacher',
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        },
        {
          name: 'Robiul Siddque Robin',
          role: 'Assistant Teacher',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        },
      ],
      buttonText: 'Read More',
    },
    management: {
      heading: 'Maneging committee',
      members: [
        {
          name: 'Md Shuvo',
          role: 'President',
          contact: '+8801759741135',
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        },
        {
          name: 'Md Alvy',
          role: 'Asst. President',
          contact: '+8801759741135',
          image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&q=80',
        },
        {
          name: 'Shohan Halder',
          role: 'Secratary',
          contact: '+8801759741135',
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        },
        {
          name: 'Robiul Siddque Robin',
          role: 'Vip Member',
          contact: '+8801759741135',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        },
      ],
      buttonText: 'Read More',
    },
    history: {
      badge: 'Academy History',
      title: 'Our School History',
      description:
        'আমাদের বিদ্যালয়টি শিক্ষা বিস্তারে দীর্ঘদিন ধরে গুরুত্বপূর্ণ ভূমিকা পালন করে আসছে। এই প্রতিষ্ঠানটি শিক্ষার্থীদের নৈতিকতা, শৃঙ্খলা এবং জ্ঞানার্জনের ক্ষেত্রে বিশেষ অবদান রেখেছে। প্রতিষ্ঠালগ্ন থেকে এখন পর্যন্ত বিদ্যালয়টি অনেক সাফল্য অর্জন করেছে এবং শিক্ষার মান উন্নয়নে নিরলসভাবে কাজ করে যাচ্ছে।\n\nআধুনিক শিক্ষা ব্যবস্থার সাথে তাল মিলিয়ে বিদ্যালয়টি পাঠদান কার্যক্রম পরিচালনা করছে। দক্ষ শিক্ষকবৃন্দ ও উন্নত শিক্ষার পরিবেশ এই প্রতিষ্ঠানের অন্যতম শক্তি।',
      buttonText: 'Read More',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=60',
    },
    statistics: {
      heading: 'Class wise Students',
      classes: [
        { label: 'Old Ten', value: 5 },
        { label: 'Six', value: 46 },
        { label: 'Seven', value: 80 },
        { label: 'Eight', value: 107 },
        { label: 'Nine', value: 100 },
        { label: 'Ten', value: 97 },
      ],
    },
    hajira: {
      heading: 'Total Attendence',
      total: 500,
      present: 450,
      absent: 50,
    },
    program: {
      heading: 'Upcomming Programs',
      items: [
        {
          title: 'জাতীয় শুদ্ধাচার কৌশল',
          image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1920&q=40&h=400',
          points: ['কর্ম পরিকল্পনা/ আদেশ / বিজ্ঞপ্তি', 'ফোকাল পয়েন্ট কর্মকর্তা ও বিকল্প কর্মকর্তা'],
        },
        {
          title: 'বার্ষিক কর্মসম্পাদন চুক্তি',
          image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1920&q=40&h=400',
          points: ['এপিএ নির্দেশিকা/পরিপত্র/এপিএ টিম', 'চুক্তিসমূহ'],
        },
        {
          title: 'জাতীয় শুদ্ধাচার কৌশল',
          image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1920&q=40&h=400',
          points: ['কর্ম পরিকল্পনা/ আদেশ / বিজ্ঞপ্তি', 'ফোকাল পয়েন্ট কর্মকর্তা ও বিকল্প কর্মকর্তা'],
        },
        {
          title: 'বার্ষিক কর্মসম্পাদন চুক্তি',
          image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1920&q=40&h=400',
          points: ['এপিএ নির্দেশিকা/পরিপত্র/এপিএ টিম', 'চুক্তিসমূহ'],
        },
      ],
    },
    follow: {
      heading: 'Follow Us',
      name: 'A K School And College',
      followers: '24,251 followers',
      title: 'এ. কে. স্কুল এন্ড কলেজ',
    },
    event: {
      heading: 'Events',
      title: 'শেখ রাসেল কুইজ প্রতিযোগিতা',
      date: '2026-02-01T10:00:00',
      label1: 'শেখ রাসেল অনলাইন কুইজ',
      label2: 'প্রতিযোগিতা ২০২১',
      linkText: 'quiz.sheikhrussel.gov.bd',
      link: '#',
      highlight: '১০টি ল্যাপটপ',
      image1: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1920&q=40&h=400',
      image2: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&q=80',
    },
    onlineclass: {
      heading: 'Online Class',
      classes: [
        {
          title: 'Class # 8 Bangla',
          image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
        },
        {
          title: 'Class # 9 Geography',
          image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80',
        },
        {
          title: 'Class # 8 Bangla',
          image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
        },
        {
          title: 'Class # 9 Geography',
          image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80',
        },
      ],
    },
    fastival: {
      heading: 'Fastival',
      title: 'ঐতিহ্যবাহী শিক্ষা প্রতিষ্ঠান এ. কে. স্কুল...',
      channel: 'A.K School And College',
      description:
        'ঐতিহ্যবাহী শিক্ষা প্রতিষ্ঠান এ. কে. স্কুল এন্ড কলেজে ১ম শ্রেণি থেকে ৯ম শ্রেণি পর্যন্ত ভর্তির প্রক্রিয়া চলছে...',
      link: 'https://akschoolandcollege.edu.bd',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      likes: '160',
      comments: '9',
      shares: '98',
    },
    review: {
      badge: 'Awesome Reviews',
      title: 'Happy Customers',
      reviews: [
        {
          name: 'Sam Billings',
          role: 'Business',
          text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
          image: 'https://i.pravatar.cc/150?u=sam',
          highlight: false,
        },
        {
          name: 'Daniel Bryan',
          role: 'Illustrator',
          text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
          image: 'https://i.pravatar.cc/150?u=daniel',
          highlight: true,
        },
        {
          name: 'David Ralaway',
          role: 'Business',
          text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
          image: 'https://i.pravatar.cc/150?u=david',
          highlight: false,
        },
        {
          name: 'Jane Doe',
          role: 'CEO',
          text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
          image: 'https://i.pravatar.cc/150?u=jane',
          highlight: false,
        },
      ],
    },
  },
};

export function cloneHomePageData(data: HomePageData): HomePageData {
  return JSON.parse(JSON.stringify(data)) as HomePageData;
}

export function createDefaultHomePageData(): HomePageData {
  return cloneHomePageData(HOME_PAGE_DEFAULT);
}

function str(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function num(value: unknown, fallback: number): number {
  if (typeof value === 'string' && value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function strArray(value: unknown, fallback: string[]): string[] {
  return Array.isArray(value) ? value.map((item) => String(item ?? '')) : fallback;
}

function obj(value: unknown): any {
  return value && typeof value === 'object' ? value : {};
}

/** Maps each item in a list over the default list. Extra items are kept too. */
function list<T>(
  value: unknown,
  fallback: T[],
  mapItem: (raw: any, def: T | undefined) => T
): T[] {
  if (!Array.isArray(value) || value.length === 0) return fallback;
  return value.map((item, index) => mapItem(obj(item), fallback[index] ?? fallback[fallback.length - 1]));
}

export function normalizeHomePageData(input: unknown): HomePageData {
  const defaults = createDefaultHomePageData();
  if (!input || typeof input !== 'object') {
    return defaults;
  }

  const raw = input as { sections?: unknown; content?: Record<string, unknown> };
  const c = defaults.content;

  // ---- Sections ----
  const rawSections = Array.isArray(raw.sections) ? (raw.sections as Partial<HomeSectionSetting>[]) : [];
  const byKey = new Map<string, Partial<HomeSectionSetting>>();
  for (const item of rawSections) {
    if (item && typeof item.key === 'string') {
      byKey.set(item.key, item);
    }
  }

  const sections: HomeSectionSetting[] = defaults.sections.map((def) => {
    const item = byKey.get(def.key);
    if (!item) return def;
    return {
      key: def.key,
      label: def.label,
      visible: bool(item.visible, def.visible),
      order: num(item.order, def.order),
      backgroundColor: str(item.backgroundColor, '').trim(),
      textColor: str(item.textColor, '').trim(),
    };
  });

  sections.sort((a, b) => a.order - b.order);
  sections.forEach((section, index) => {
    section.order = index + 1;
  });

  // ---- Content ----
  const content = obj(raw.content);
  const counter = obj(content['counter']);
  const tutorial = obj(content['tutorial']);
  const speach = obj(content['speach']);
  const corner = obj(content['corner']);
  const ourteacher = obj(content['ourteacher']);
  const management = obj(content['management']);
  const history = obj(content['history']);
  const statistics = obj(content['statistics']);
  const hajira = obj(content['hajira']);
  const program = obj(content['program']);
  const follow = obj(content['follow']);
  const event = obj(content['event']);
  const onlineclass = obj(content['onlineclass']);
  const fastival = obj(content['fastival']);
  const review = obj(content['review']);

  return {
    sections,
    content: {
      counter: {
        founded: num(counter.founded, c.counter.founded),
        campus: num(counter.campus, c.counter.campus),
        staff: num(counter.staff, c.counter.staff),
        students: num(counter.students, c.counter.students),
      },
      tutorial: {
        badge: str(tutorial.badge, c.tutorial.badge),
        subtitle: str(tutorial.subtitle, c.tutorial.subtitle),
        title: str(tutorial.title, c.tutorial.title),
        description: str(tutorial.description, c.tutorial.description),
        buttonText: str(tutorial.buttonText, c.tutorial.buttonText),
        buttonLink: str(tutorial.buttonLink, c.tutorial.buttonLink),
        image: str(tutorial.image, c.tutorial.image),
      },
      speach: {
        heading: str(speach.heading, c.speach.heading),
        cards: list(speach.cards, c.speach.cards, (r, d) => ({
          image: str(r.image, d?.image ?? ''),
          name: str(r.name, d?.name ?? ''),
          role: str(r.role, d?.role ?? ''),
          title: str(r.title, d?.title ?? ''),
          text: str(r.text, d?.text ?? ''),
          signature: str(r.signature, d?.signature ?? ''),
        })),
      },
      corner: {
        heading: str(corner.heading, c.corner.heading),
        items: list(corner.items, c.corner.items, (r, d) => ({
          title: str(r.title, d?.title ?? ''),
          image: str(r.image, d?.image ?? ''),
          link: str(r.link, d?.link ?? '#'),
          iconBg: str(r.iconBg, d?.iconBg ?? 'bg-yellow-400'),
        })),
      },
      ourteacher: {
        heading: str(ourteacher.heading, c.ourteacher.heading),
        buttonText: str(ourteacher.buttonText, c.ourteacher.buttonText),
        teachers: list(ourteacher.teachers, c.ourteacher.teachers, (r, d) => ({
          name: str(r.name, d?.name ?? ''),
          role: str(r.role, d?.role ?? ''),
          image: str(r.image, d?.image ?? ''),
        })),
      },
      management: {
        heading: str(management.heading, c.management.heading),
        buttonText: str(management.buttonText, c.management.buttonText),
        members: list(management.members, c.management.members, (r, d) => ({
          name: str(r.name, d?.name ?? ''),
          role: str(r.role, d?.role ?? ''),
          contact: str(r.contact, d?.contact ?? ''),
          image: str(r.image, d?.image ?? ''),
        })),
      },
      history: {
        badge: str(history.badge, c.history.badge),
        title: str(history.title, c.history.title),
        description: str(history.description, c.history.description),
        buttonText: str(history.buttonText, c.history.buttonText),
        image: str(history.image, c.history.image),
      },
      statistics: {
        heading: str(statistics.heading, c.statistics.heading),
        classes: list(statistics.classes, c.statistics.classes, (r, d) => ({
          label: str(r.label, d?.label ?? ''),
          value: num(r.value, d?.value ?? 0),
        })),
      },
      hajira: {
        heading: str(hajira.heading, c.hajira.heading),
        total: num(hajira.total, c.hajira.total),
        present: num(hajira.present, c.hajira.present),
        absent: num(hajira.absent, c.hajira.absent),
      },
      program: {
        heading: str(program.heading, c.program.heading),
        items: list(program.items, c.program.items, (r, d) => ({
          title: str(r.title, d?.title ?? ''),
          image: str(r.image, d?.image ?? ''),
          points: strArray(r.points, d?.points ?? []),
        })),
      },
      follow: {
        heading: str(follow.heading, c.follow.heading),
        name: str(follow.name, c.follow.name),
        followers: str(follow.followers, c.follow.followers),
        title: str(follow.title, c.follow.title),
      },
      event: {
        heading: str(event.heading, c.event.heading),
        title: str(event.title, c.event.title),
        date: str(event.date, c.event.date),
        label1: str(event.label1, c.event.label1),
        label2: str(event.label2, c.event.label2),
        linkText: str(event.linkText, c.event.linkText),
        link: str(event.link, c.event.link),
        highlight: str(event.highlight, c.event.highlight),
        image1: str(event.image1, c.event.image1),
        image2: str(event.image2, c.event.image2),
      },
      onlineclass: {
        heading: str(onlineclass.heading, c.onlineclass.heading),
        classes: list(onlineclass.classes, c.onlineclass.classes, (r, d) => ({
          title: str(r.title, d?.title ?? ''),
          image: str(r.image, d?.image ?? ''),
        })),
      },
      fastival: {
        heading: str(fastival.heading, c.fastival.heading),
        title: str(fastival.title, c.fastival.title),
        channel: str(fastival.channel, c.fastival.channel),
        description: str(fastival.description, c.fastival.description),
        link: str(fastival.link, c.fastival.link),
        image: str(fastival.image, c.fastival.image),
        likes: str(fastival.likes, c.fastival.likes),
        comments: str(fastival.comments, c.fastival.comments),
        shares: str(fastival.shares, c.fastival.shares),
      },
      review: {
        badge: str(review.badge, c.review.badge),
        title: str(review.title, c.review.title),
        reviews: list(review.reviews, c.review.reviews, (r, d) => ({
          name: str(r.name, d?.name ?? ''),
          role: str(r.role, d?.role ?? ''),
          text: str(r.text, d?.text ?? ''),
          image: str(r.image, d?.image ?? ''),
          highlight: bool(r.highlight, d?.highlight ?? false),
        })),
      },
    },
  };
}
