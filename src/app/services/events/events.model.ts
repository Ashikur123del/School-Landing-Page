export type EventCategoryKey = 'academic' | 'sports' | 'cultural' | 'seminar';
export type EventStatusKey = 'upcoming' | 'past';

export interface EventRecord {
  id: string;
  title: string;
  category: EventCategoryKey;
  status: EventStatusKey;
  date: string;
  time: string;
  venue: string;
  organizer: string;
  image: string;
  summary: string;
  highlights: string[];
  registrationOpen?: boolean;
}

export const EVENT_CATEGORIES: { value: EventCategoryKey; label: string }[] = [
  { value: 'academic', label: 'একাডেমিক' },
  { value: 'sports', label: 'ক্রীড়া' },
  { value: 'cultural', label: 'সাংস্কৃতিক' },
  { value: 'seminar', label: 'সেমিনার' },
];

export const EVENT_STATUSES: { value: EventStatusKey; label: string }[] = [
  { value: 'upcoming', label: 'আসন্ন' },
  { value: 'past', label: 'সম্পন্ন' },
];

export function eventCategoryLabel(category: string): string {
  return EVENT_CATEGORIES.find((c) => c.value === category)?.label ?? 'সাধারণ';
}

export function emptyEventRecord(): EventRecord {
  return {
    id: '',
    title: '',
    category: 'academic',
    status: 'upcoming',
    date: '',
    time: '',
    venue: '',
    organizer: '',
    image: '',
    summary: '',
    highlights: [],
    registrationOpen: false,
  };
}

export const EVENTS_DEFAULT: EventRecord[] = [
  {
    id: 'ev-1',
    title: 'বার্ষিক ক্রীড়া ও অ্যাথলেটিক্স প্রতিযোগিতা ২০২৭',
    category: 'sports',
    status: 'upcoming',
    date: '২৮ জানুয়ারি ২০২৭',
    time: '০৯:০০ AM – ০৪:০০ PM',
    venue: 'প্রতিষ্ঠান খেলার মাঠ',
    organizer: 'ক্রীড়া ও শারীরিক শিক্ষা কমিটি',
    image:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
    summary:
      'ষষ্ঠ থেকে দ্বাদশ শ্রেণির শিক্ষার্থীদের অংশগ্রহণে দৌড়, দীর্ঘ লম্ফ, রিলে ও প্রীতি ম্যাচ অনুষ্ঠিত হবে।',
    highlights: [
      'হাউসভিত্তিক মার্চপাস্ট ও ডিসপ্লে',
      'বালক ও বালিকা উভয় শাখার পৃথক ইভেন্ট',
      'বিজয়ীদের মাঝে ক্রেস্ট ও সনদ বিতরণ',
    ],
    registrationOpen: true,
  },
  {
    id: 'ev-2',
    title: 'বিজ্ঞান ও আইসিটি প্রজেক্ট প্রদর্শনী',
    category: 'academic',
    status: 'upcoming',
    date: '১০ ফেব্রুয়ারি ২০২৭',
    time: '১০:০০ AM – ০২:৩০ PM',
    venue: 'অডিটোরিয়াম ও বিজ্ঞান ভবন',
    organizer: 'বিজ্ঞান ক্লাব ও ICT বিভাগ',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
    summary:
      'শিক্ষার্থীদের উদ্ভাবনী মডেল, রোবটিক্স প্রজেক্ট এবং ডিজিটাল সল্যুশন উপস্থাপনের বার্ষিক আয়োজন।',
    highlights: [
      'জুনিয়র ও সিনিয়র গ্রুপে প্রজেক্ট মূল্যায়ন',
      'সেরা তিনটি দলকে বিশেষ সম্মাননা',
      'অভিভাবক ও অতিথিদের জন্য উন্মুক্ত পরিদর্শন',
    ],
    registrationOpen: true,
  },
  {
    id: 'ev-3',
    title: 'উচ্চশিক্ষা ও ক্যারিয়ার গাইডলাইন সেমিনার',
    category: 'seminar',
    status: 'upcoming',
    date: '২০ ফেব্রুয়ারি ২০২৭',
    time: '১১:০০ AM – ০১:৩০ PM',
    venue: 'কলেজ সেমিনার কক্ষ',
    organizer: 'একাডেমিক কাউন্সিল',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    summary:
      'একাদশ ও দ্বাদশ শ্রেণির শিক্ষার্থীদের বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি, স্কলারশিপ ও দক্ষতা উন্নয়নে দিকনির্দেশনা।',
    highlights: [
      'বিষয়ভিত্তিক প্রস্তুতি কৌশল আলোচনা',
      'প্রশ্নোত্তর ও ক্যারিয়ার কাউন্সেলিং সেশন',
    ],
    registrationOpen: true,
  },
  {
    id: 'ev-4',
    title: 'বিজয় দিবস আলোচনা সভা ও সাংস্কৃতিক সন্ধ্যা',
    category: 'cultural',
    status: 'past',
    date: '১৬ ডিসেম্বর ২০২৬',
    time: '১০:০০ AM – ০২:০০ PM',
    venue: 'কেন্দ্রীয় মঞ্চ',
    organizer: 'সাংস্কৃতিক সংসদ',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    summary:
      'মুক্তিযুদ্ধের চেতনায় দেশাত্মবোধক গান, কবিতা আবৃত্তি, নাটিকা ও আলোচনা সভার মাধ্যমে দিবসটি উদযাপিত হয়েছে।',
    highlights: [
      'শহীদ মিনারে পুষ্পস্তবক অর্পণ',
      'শিক্ষক ও শিক্ষার্থীদের যৌথ সাংস্কৃতিক পরিবেশনা',
    ],
    registrationOpen: false,
  },
  {
    id: 'ev-5',
    title: 'অভিভাবক-শিক্ষক সমন্বয় ও মেধা বৃত্তি প্রদান',
    category: 'academic',
    status: 'past',
    date: '২৮ নভেম্বর ২০২৬',
    time: '১০:০০ AM – ১২:৩০ PM',
    venue: 'প্রধান হলরুম',
    organizer: 'একাডেমিক শাখা',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
    summary:
      'অর্ধবার্ষিক পরীক্ষার শীর্ষ মেধাবী শিক্ষার্থীদের সম্মাননা এবং উপস্থিতি বৃদ্ধির কর্মপরিকল্পনা গৃহীত হয়েছে।',
    highlights: ['শাখাভিত্তিক ফলাফল পর্যালোচনা', 'মেধাবী শিক্ষার্থীদের বৃত্তি প্রদান'],
    registrationOpen: false,
  },
];
