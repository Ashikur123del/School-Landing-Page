export type CareerDepartmentKey = 'school' | 'college' | 'admin';
export type CareerJobType = 'Full-Time' | 'Part-Time';

export interface JobOpening {
  id: string;
  title: string;
  department: CareerDepartmentKey;
  departmentLabel: string;
  jobType: CareerJobType;
  vacancies: number;
  deadline: string;
  qualification: string;
  salaryRange: string;
  summary: string;
  requirements: string[];
}

export const CAREER_DEPARTMENTS: { value: CareerDepartmentKey; label: string }[] = [
  { value: 'school', label: 'স্কুল শাখা' },
  { value: 'college', label: 'কলেজ শাখা' },
  { value: 'admin', label: 'প্রশাসনিক ও আইটি' },
];

export const CAREER_JOB_TYPES: CareerJobType[] = ['Full-Time', 'Part-Time'];

export function careerDepartmentLabel(department: string): string {
  return CAREER_DEPARTMENTS.find((d) => d.value === department)?.label ?? 'সাধারণ';
}

export function emptyJobOpening(): JobOpening {
  return {
    id: '',
    title: '',
    department: 'school',
    departmentLabel: 'স্কুল শাখা (৬ষ্ঠ – ১০ম)',
    jobType: 'Full-Time',
    vacancies: 1,
    deadline: '',
    qualification: '',
    salaryRange: '',
    summary: '',
    requirements: [],
  };
}

export const CAREER_DEFAULT: JobOpening[] = [
  {
    id: 'job-1',
    title: 'সহকারী শিক্ষক (গণিত ও বিজ্ঞান)',
    department: 'school',
    departmentLabel: 'স্কুল শাখা (৬ষ্ঠ – ১০ম)',
    jobType: 'Full-Time',
    vacancies: 2,
    deadline: '১০ জানুয়ারি ২০২৭',
    qualification: 'সংশ্লিষ্ট বিষয়ে স্নাতক (সম্মান) / স্নাতকোত্তর ও বি.এড অগ্রাধিকার',
    salaryRange: 'প্রতিষ্ঠান নির্ধারিত স্কেল',
    summary: 'মাধ্যমিক পর্যায়ে গণিত ও বিজ্ঞান বিষয়ে পাঠদান, ল্যাব তদারকি এবং মূল্যায়ন কার্যক্রম পরিচালনা।',
    requirements: [
      'বাংলা ও ইংরেজি উভয় মাধ্যমে পাঠদানের সক্ষমতা',
      'ডিজিটাল ক্লাসরুম ও মাল্টিমিডিয়া কনটেন্ট ব্যবহারের অভিজ্ঞতা',
      'শিক্ষার্থীদের নিয়মিত অ্যাসেসমেন্ট ও অভিভাবক সমন্বয়',
    ],
  },
  {
    id: 'job-2',
    title: 'প্রভাষক (ইংরেজি)',
    department: 'college',
    departmentLabel: 'কলেজ শাখা (একাদশ – দ্বাদশ)',
    jobType: 'Full-Time',
    vacancies: 1,
    deadline: '১৫ জানুয়ারি ২০২৭',
    qualification: 'ইংরেজিতে স্নাতক (সম্মান) ও স্নাতকোত্তর (NTRCA নিবন্ধন অগ্রাধিকার)',
    salaryRange: 'প্রতিষ্ঠান নির্ধারিত স্কেল',
    summary: 'উচ্চ মাধ্যমিক শ্রেণিতে ইংরেজি ১ম ও ২য় পত্র পাঠদান, স্পোকেন/রাইটিং ওয়ার্কশপ ও বোর্ড প্রস্তুতি।',
    requirements: [
      'কমপক্ষে ২ বছরের পাঠদানের অভিজ্ঞতা',
      'উচ্চারণ, গ্রামার ও একাডেমিক রাইটিংয়ে দক্ষতা',
      'পরীক্ষার প্রশ্নপত্র প্রণয়ন ও উত্তরপত্র মূল্যায়নের অভিজ্ঞতা',
    ],
  },
  {
    id: 'job-3',
    title: 'প্রভাষক (আইসিটি)',
    department: 'college',
    departmentLabel: 'কলেজ শাখা',
    jobType: 'Full-Time',
    vacancies: 1,
    deadline: '১৮ জানুয়ারি ২০২৭',
    qualification: 'CSE / ICT / পদার্থবিজ্ঞান বা সংশ্লিষ্ট বিষয়ে স্নাতক/স্নাতকোত্তর',
    salaryRange: 'আলোচনা সাপেক্ষে',
    summary: 'আইসিটি ক্লাস পরিচালনা, কম্পিউটার ল্যাব রক্ষণাবেক্ষণ এবং ডিজিটাল একাডেমিক কার্যক্রমে সহায়তা।',
    requirements: [
      'নেটওয়ার্কিং, অফিস স্যুট ও ল্যাব ম্যানেজমেন্টে বাস্তব অভিজ্ঞতা',
      'শিক্ষার্থীদের প্র্যাকটিক্যাল সেশন তদারকির দক্ষতা',
    ],
  },
  {
    id: 'job-4',
    title: 'অফিস সহকারী ও অ্যাকাউন্টস অপারেটর',
    department: 'admin',
    departmentLabel: 'প্রশাসনিক ও হিসাব শাখা',
    jobType: 'Full-Time',
    vacancies: 2,
    deadline: '২০ জানুয়ারি ২০২৭',
    qualification: 'বাণিজ্য বিভাগে স্নাতক বা সমমান',
    salaryRange: 'প্রতিষ্ঠান নির্ধারিত স্কেল',
    summary: 'শিক্ষার্থী ফি সংগ্রহ, ভাউচার এন্ট্রি, ইআইআইএন/ডাটা এন্ট্রি এবং অফিস নথি সংরক্ষণ।',
    requirements: [
      'MS Excel ও অ্যাকাউন্টিং সফটওয়্যারে দক্ষতা',
      'বাংলা ও ইংরেজিতে টাইপিংয়ে গতি',
      'নির্ভুল রেকর্ডকিপিং ও গোপনীয়তা বজায় রাখার মানসিকতা',
    ],
  },
];
