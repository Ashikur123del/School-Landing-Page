import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideTarget,
  LucideEye,
  LucideCheck,
  LucideArrowRight,
  LucideFlag,
  LucideSparkles,
  LucideHeart,
  LucideShieldCheck,
  LucideLightbulb,
  LucideUsers,
  LucideAward,
  LucideLaptop,
  LucideCompass,
  LucideGraduationCap,
  LucideDynamicIcon,

} from '@lucide/angular';

@Component({
  selector: 'app-mission-vision',
  standalone: true,
  imports: [RouterLink, LucideDynamicIcon],
  templateUrl: './mission-vision.html',
  styleUrl: './mission-vision.css',
})
export class MissionVision {
  bannerImage = '/assets/about-3.jpeg';

  icons = {
    Target: LucideTarget,
    Eye: LucideEye,
    Check: LucideCheck,
    ArrowRight: LucideArrowRight,
    Flag: LucideFlag,
    Sparkles: LucideSparkles,
    Compass: LucideCompass,
    GraduationCap: LucideGraduationCap,
  };

  mission = {
    title: 'আমাদের লক্ষ্য',
    subtitle: 'Our Mission',
    description:
      'প্রত্যেক শিক্ষার্থীর সুপ্ত প্রতিভা বিকশিত করে তাদের যুগোপযোগী জ্ঞান, নৈতিকতা ও আত্মবিশ্বাসে সমৃদ্ধ করা, যাতে তারা ভবিষ্যতের চ্যালেঞ্জ মোকাবিলায় সক্ষম হয়।',
    points: [
      'মানসম্মত ও যুগোপযোগী শিক্ষা নিশ্চিত করা',
      'নৈতিক মূল্যবোধ ও শৃঙ্খলাবোধ গড়ে তোলা',
      'প্রতিটি শিক্ষার্থীর স্বতন্ত্র প্রতিভার বিকাশ ঘটানো',
    ],
  };

  vision = {
    title: 'আমাদের রূপকল্প',
    subtitle: 'Our Vision',
    description:
      'একটি আধুনিক, স্বচ্ছ ও মানবিক শিক্ষাপ্রতিষ্ঠান হিসেবে নিজেদের প্রতিষ্ঠিত করা, যা মানসম্মত শিক্ষার মাধ্যমে সমাজ ও দেশের উন্নয়নে ভূমিকা রাখবে।',
    points: [
      'আধুনিক ও প্রযুক্তিনির্ভর শিক্ষা ব্যবস্থা গড়ে তোলা',
      'স্বচ্ছ ও জবাবদিহিমূলক প্রশাসন নিশ্চিত করা',
      'সমাজ ও দেশের জন্য দক্ষ সুনাগরিক তৈরি করা',
    ],
  };

  values = [
    {
      title: 'নৈতিকতা',
      description: 'সততা, শ্রদ্ধা ও দায়িত্ববোধ আমাদের প্রতিটি কাজের ভিত্তি।',
      icon: LucideShieldCheck,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'শ্রেষ্ঠত্ব',
      description: 'পাঠদান ও মূল্যায়নে সবসময় সর্বোচ্চ মান বজায় রাখার চেষ্টা।',
      icon: LucideAward,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      title: 'সৃজনশীলতা',
      description: 'নতুন চিন্তা, কৌতূহল ও উদ্ভাবনী মনোভাবকে উৎসাহিত করা।',
      icon: LucideLightbulb,
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      title: 'সহযোগিতা',
      description: 'শিক্ষক, শিক্ষার্থী ও অভিভাবকের পারস্পরিক সহযোগিতায় এগিয়ে চলা।',
      icon: LucideUsers,
      color: 'bg-indigo-100 text-indigo-700',
    },
    {
      title: 'মানবিকতা',
      description: 'প্রত্যেকের প্রতি সহমর্মিতা ও সম্মান নিয়ে একটি উষ্ণ পরিবেশ গড়ে তোলা।',
      icon: LucideHeart,
      color: 'bg-rose-100 text-rose-700',
    },
    {
      title: 'আধুনিকতা',
      description: 'ডিজিটাল ব্যবস্থাপনা ও নতুন প্রযুক্তির সঠিক ব্যবহার।',
      icon: LucideLaptop,
      color: 'bg-teal-100 text-teal-700',
    },
  ];

  goals = [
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
  ];

  goalColors = [
    'bg-blue-600',
    'bg-emerald-600',
    'bg-amber-500',
    'bg-indigo-600',
    'bg-rose-500',
  ];
}