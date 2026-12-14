import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface FacilityItem {
  title: string;
  tag: string;
  description: string;
  image: string;
  badgeClass: string;
}

@Component({
  selector: 'app-infrastructure',
  imports: [RouterLink],
  templateUrl: './infrastructure.html',
  styleUrl: './infrastructure.css',
})
export class Infrastructure {
  bannerImage =
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80';

  stats = [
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
  ];

  facilities: FacilityItem[] = [
    {
      title: 'শ্রেণিকক্ষ ও স্মার্ট কক্ষ',
      tag: 'Academic Space',
      description:
        'পর্যাপ্ত আলো-বাতাস, সুশৃঙ্খল আসন ব্যবস্থা এবং প্রয়োজনীয় মাল্টিমিডিয়া উপকরণসহ পাঠদানের উপযোগী শ্রেণিকক্ষ।',
      image:
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: 'বিজ্ঞানাগার (Science Lab)',
      tag: 'Practical Lab',
      description:
        'পদার্থ, রসায়ন ও জীববিজ্ঞানের ব্যবহারিক ক্লাস পরিচালনার জন্য প্রয়োজনীয় যন্ত্রপাতি ও নিরাপত্তা ব্যবস্থাসহ ল্যাব।',
      image:
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: 'কম্পিউটার ও আইসিটি ল্যাব',
      tag: 'ICT & Digital',
      description:
        'শিক্ষার্থীদের ব্যবহারিক তথ্য ও যোগাযোগ প্রযুক্তি চর্চার জন্য কম্পিউটার ও নেটওয়ার্ক সুবিধাসম্পন্ন আধুনিক ল্যাব।',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      title: 'সমৃদ্ধ লাইব্রেরি',
      tag: 'Knowledge Hub',
      description:
        'পাঠ্যবই, রেফারেন্স বই, বিজ্ঞান ও সাধারণ জ্ঞানের বই এবং নিয়মিত পাঠের উপযোগী শান্ত পরিবেশ।',
      image:
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      title: 'খেলার মাঠ ও সহশিক্ষা প্রাঙ্গণ',
      tag: 'Sports & Culture',
      description:
        'নিয়মিত শারীরিক চর্চা, খেলাধুলা, বার্ষিক ক্রীড়া ও সাংস্কৃতিক আয়োজনের জন্য উন্মুক্ত ও সুপরিসর প্রাঙ্গণ।',
      image:
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    },
    {
      title: 'নিরাপত্তা, পানি ও স্বাস্থ্য সুবিধা',
      tag: 'Safety & Hygiene',
      description:
        'সার্বক্ষণিক সিসিটিভি নজরদারি, বিশুদ্ধ খাবার পানি, পৃথক ওয়াশরুম এবং প্রাথমিক চিকিৎসা সহায়তা ব্যবস্থা।',
      image:
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    },
  ];

  safetyPoints = [
    'প্রধান ফটক ও গুরুত্বপূর্ণ পয়েন্টে সিসিটিভি মনিটরিং এবং দায়িত্বপ্রাপ্ত নিরাপত্তা কর্মী',
    'শিক্ষার্থীদের জন্য বিশুদ্ধ খাবার পানি ও নিয়মিত পরিচ্ছন্ন ওয়াশরুম ব্যবস্থা',
    'কমন রুম ও জরুরি প্রয়োজনে প্রাথমিক চিকিৎসা (First-Aid) সহায়তা',
    'ডিজিটাল নোটিশ ও ম্যানেজমেন্ট সিস্টেমের মাধ্যমে দ্রুত প্রশাসনিক সমন্বয়',
  ];
}