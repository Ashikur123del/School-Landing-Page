export interface InstitutionCode {
  label: string;
  value: string;
}

export interface ContactInfoCard {
  id: string;
  title: string;
  primaryValue: string;
  secondaryValue: string;
  badgeText: string;
  badgeClass: string;
  copyableValue?: string;
}

export interface ContactContent {
  bannerImage: string;
  institutionCodes: InstitutionCode[];
  contactCards: ContactInfoCard[];
}

export function emptyContactContent(): ContactContent {
  return {
    bannerImage: '',
    institutionCodes: [],
    contactCards: [],
  };
}

export const CONTACT_DEFAULT: ContactContent = {
  bannerImage:
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80',
  institutionCodes: [
    { label: 'EIIN', value: '108451' },
    { label: 'School Code', value: '1131' },
    { label: 'College Code', value: '1835' },
    { label: 'Thana Code', value: '19' },
  ],
  contactCards: [
    {
      id: 'address',
      title: 'ক্যাম্পাস ও প্রশাসনিক ঠিকানা',
      primaryValue: 'এ. কে. স্কুল এন্ড কলেজ ক্যাম্পাস',
      secondaryValue: 'থানা কোড: ১৯ • প্রশাসনিক ও একাডেমিক ভবন',
      badgeText: 'Location',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'phone',
      title: 'অফিস ও ভর্তি হেল্পলাইন',
      primaryValue: '+880 1XXX-XXXXXX',
      secondaryValue: 'ক্লিক করে নম্বর কপি করুন • ভর্তি ও দাপ্তরিক সহায়তা',
      badgeText: 'Phone',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      copyableValue: '+8801XXXXXXXXX',
    },
    {
      id: 'email',
      title: 'ইমেইল যোগাযোগ',
      primaryValue: 'info@akschoolcollege.edu.bd',
      secondaryValue: 'ক্লিক করে ইমেইল কপি করুন • দাপ্তরিক পত্র ও অনুসন্ধান',
      badgeText: 'Email',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      copyableValue: 'info@akschoolcollege.edu.bd',
    },
    {
      id: 'hours',
      title: 'অফিস ও পাঠদান সময়সূচি',
      primaryValue: 'রবিবার – বৃহস্পতিবার (সকাল ৮:৩০ – দুপুর ২:৩০)',
      secondaryValue: 'শুক্রবার ও শনিবার সাপ্তাহিক ছুটির দিন',
      badgeText: 'Office Hours',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
  ],
};
