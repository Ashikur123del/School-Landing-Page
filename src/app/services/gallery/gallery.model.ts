/* ---------- PHOTO GALLERY ---------- */
export type PhotoCategoryKey = 'national' | 'sports-culture' | 'science-club' | 'ceremony';

export interface GalleryPhotoRecord {
  id: string;
  title: string;
  category: PhotoCategoryKey;
  eventDate: string;
  image: string;
}

export const PHOTO_CATEGORIES: {
  value: PhotoCategoryKey;
  label: string;
  badgeClass: string;
}[] = [
  {
    value: 'national',
    label: 'জাতীয় দিবস',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    value: 'sports-culture',
    label: 'ক্রীড়া ও সংস্কৃতি',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    value: 'science-club',
    label: 'বিজ্ঞান ও বিতর্ক',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    value: 'ceremony',
    label: 'সংবর্ধনা ও পুরস্কার',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
];

export function photoCategoryLabel(category: string): string {
  return PHOTO_CATEGORIES.find((c) => c.value === category)?.label ?? 'অন্যান্য';
}

export function photoCategoryBadge(category: string): string {
  return (
    PHOTO_CATEGORIES.find((c) => c.value === category)?.badgeClass ??
    'bg-slate-50 text-slate-700 border-slate-200'
  );
}

export function emptyPhotoRecord(): GalleryPhotoRecord {
  return {
    id: '',
    title: '',
    category: 'national',
    eventDate: '',
    image: '',
  };
}

export const PHOTOS_DEFAULT: GalleryPhotoRecord[] = [
  {
    id: 'national-1',
    title: 'মহান স্বাধীনতা ও বিজয় দিবস উদযাপন',
    category: 'national',
    eventDate: '১৬ ডিসেম্বর ও ২৬ মার্চ',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'sports-1',
    title: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ও প্যারেড',
    category: 'sports-culture',
    eventDate: 'বার্ষিক ক্রীড়া সপ্তাহ',
    image:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'science-1',
    title: 'আন্তঃশ্রেণি বিজ্ঞান মেলা ও প্রজেক্ট প্রদর্শনী',
    category: 'science-club',
    eventDate: 'বার্ষিক বিজ্ঞান মেলা',
    image:
      'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'ceremony-1',
    title: 'কৃতি শিক্ষার্থী সংবর্ধনা ও পুরস্কার বিতরণ',
    category: 'ceremony',
    eventDate: 'বার্ষিক পুরস্কার বিতরণী',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'culture-2',
    title: 'বার্ষিক সাংস্কৃতিক অনুষ্ঠান ও দেয়ালিকা প্রকাশ',
    category: 'sports-culture',
    eventDate: 'সাংস্কৃতিক উৎসব',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'debate-2',
    title: 'বিতর্ক প্রতিযোগিতা ও কুইজ উৎসব',
    category: 'science-club',
    eventDate: 'সহশিক্ষা কার্যক্রম',
    image:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'ceremony-2',
    title: 'নবীন বরণ ও বিদায় সংবর্ধনা অনুষ্ঠান',
    category: 'ceremony',
    eventDate: 'একাদশ শ্রেণি ও বিদায়ী ব্যাচ',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'national-2',
    title: 'আন্তর্জাতিক মাতৃভাষা দিবস ও প্রভাতফেরি',
    category: 'national',
    eventDate: '২১ ফেব্রুয়ারি',
    image:
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80',
  },
];

/* ---------- VIDEO GALLERY ---------- */
export type VideoCategoryKey = 'events' | 'sports-culture' | 'academics-club';

export interface GalleryVideoRecord {
  id: string;
  title: string;
  category: VideoCategoryKey;
  duration: string;
  eventLabel: string;
  description: string;
  thumbnail: string;
  embedUrl: string;
}

export const VIDEO_CATEGORIES: {
  value: VideoCategoryKey;
  label: string;
  badgeClass: string;
}[] = [
  {
    value: 'events',
    label: 'জাতীয় দিবস ও সংবর্ধনা',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    value: 'sports-culture',
    label: 'ক্রীড়া ও সাংস্কৃতিক',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    value: 'academics-club',
    label: 'বিজ্ঞান, বিতর্ক ও ক্লাব',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
];

export function videoCategoryLabel(category: string): string {
  return VIDEO_CATEGORIES.find((c) => c.value === category)?.label ?? 'অন্যান্য';
}

export function videoCategoryBadge(category: string): string {
  return (
    VIDEO_CATEGORIES.find((c) => c.value === category)?.badgeClass ??
    'bg-slate-50 text-slate-700 border-slate-200'
  );
}

export function emptyVideoRecord(): GalleryVideoRecord {
  return {
    id: '',
    title: '',
    category: 'events',
    duration: '',
    eventLabel: '',
    description: '',
    thumbnail: '',
    embedUrl: '',
  };
}

/** YouTube watch/shorts/youtu.be link কে embed URL এ বদলায়। অন্য URL অপরিবর্তিত থাকে। */
export function toEmbedUrl(url: string): string {
  const value = url.trim();
  if (!value) return '';

  const yt = value.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;

  return value;
}

export const VIDEOS_DEFAULT: GalleryVideoRecord[] = [
  {
    id: 'vid-victory-day',
    title: 'মহান বিজয় দিবস ও জাতীয় দিবস বিশেষ আয়োজন',
    category: 'events',
    duration: '05:40',
    eventLabel: 'বিশেষ অনুষ্ঠান কভারেজ',
    description:
      'শিক্ষক ও শিক্ষার্থীদের অংশগ্রহণে জাতীয় দিবস উদযাপন, আলোচনা সভা ও দেশাত্মবোধক পরিবেশনার ভিডিও ঝলক।',
    thumbnail:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'vid-sports',
    title: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরস্কার বিতরণী',
    category: 'sports-culture',
    duration: '07:15',
    eventLabel: 'বার্ষিক ক্রীড়া উৎসব',
    description:
      'ট্র্যাক ইভেন্ট, দলগত খেলাধুলা, মার্চ-পাস্ট এবং বিজয়ীদের হাতে পুরস্কার তুলে দেওয়ার নির্বাচিত ভিডিও মুহূর্ত।',
    thumbnail:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'vid-science',
    title: 'বিজ্ঞান মেলা ও প্রজেক্ট উপস্থাপনা',
    category: 'academics-club',
    duration: '06:20',
    eventLabel: 'বিজ্ঞান ও উদ্ভাবন',
    description:
      'শিক্ষার্থীদের তৈরি বিজ্ঞান ও প্রযুক্তিভিত্তিক প্রজেক্টগুলোর ব্যাখ্যা এবং প্রদর্শনীর ভিডিও সংকলন।',
    thumbnail:
      'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'vid-cultural',
    title: 'বার্ষিক সাংস্কৃতিক সন্ধ্যা ও আবৃত্তি',
    category: 'sports-culture',
    duration: '08:05',
    eventLabel: 'সাংস্কৃতিক অনুষ্ঠান',
    description:
      'কবিতা আবৃত্তি, সংগীত, নৃত্য ও নাটিকার মাধ্যমে শিক্ষার্থীদের সৃজনশীল পরিবেশনার ভিডিও।',
    thumbnail:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'vid-debate',
    title: 'আন্তঃশ্রেণি বিতর্ক ও কুইজ প্রতিযোগিতা',
    category: 'academics-club',
    duration: '04:50',
    eventLabel: 'সহশিক্ষা ও নেতৃত্ব',
    description:
      'যুক্তি, উপস্থাপনা ও বিশ্লেষণ দক্ষতা যাচাইয়ে শিক্ষার্থীদের বিতর্ক ও কুইজ পর্বের অংশবিশেষ।',
    thumbnail:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'vid-orientation',
    title: 'নবীন বরণ ও কৃতি শিক্ষার্থী সংবর্ধনা',
    category: 'events',
    duration: '06:55',
    eventLabel: 'সংবর্ধনা অনুষ্ঠান',
    description:
      'নবীন শিক্ষার্থীদের বরণ এবং বোর্ড পরীক্ষায় ভালো ফলাফল অর্জনকারীদের সংবর্ধনা অনুষ্ঠানের ভিডিও।',
    thumbnail:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
];
