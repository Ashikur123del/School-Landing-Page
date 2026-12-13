import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import {
  LucideUsers,
  LucidePresentation,
  LucideBadgeCheck,
  LucideLaptop,
  LucideArrowRight,
  LucideMessageSquareQuote,
  LucideQuote,
  LucideFlag,
  LucideSparkles,
  LucideCheck,
  LucideTarget,
  LucideEye,
  LucideSmartphone,
  LucideMail,
} from '@lucide/angular';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    RouterLink,
    NgClass,
    LucideUsers,
    LucidePresentation,
    LucideBadgeCheck,
    LucideLaptop,
    LucideArrowRight,
    LucideMessageSquareQuote,
    LucideQuote,
    LucideFlag,
    LucideSparkles,
    LucideCheck,
    LucideTarget,
    LucideEye,
    LucideSmartphone,
    LucideMail,
  ],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  bannerImage = '/assets/about-3.jpeg';
  principalImage = '/assets/principal.jpg';

  stats = [
    {
      value: '1,500+',
      label: 'শিক্ষার্থী',
      type: 'students' as const,
      color: 'bg-blue-100 text-blue-700',
      border: 'border-t-blue-600',
    },
    {
      value: '70+',
      label: 'অভিজ্ঞ শিক্ষক',
      type: 'teachers' as const,
      color: 'bg-emerald-100 text-emerald-700',
      border: 'border-t-emerald-500',
    },
    {
      value: '108451',
      label: 'EIIN Number',
      type: 'eiin' as const,
      color: 'bg-amber-100 text-amber-700',
      border: 'border-t-amber-400',
    },
    {
      value: 'Smart',
      label: 'ডিজিটাল ব্যবস্থাপনা',
      type: 'smart' as const,
      color: 'bg-indigo-100 text-indigo-700',
      border: 'border-t-indigo-500',
    },
  ];

  accents = [
    'bg-blue-100 text-blue-700',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700',
    'bg-indigo-100 text-indigo-700',
    'bg-rose-100 text-rose-700',
    'bg-teal-100 text-teal-700',
  ];

  highlights = [
    'নিয়মিত ক্লাস মনিটরিং ও একাডেমিক অগ্রগতির প্রতিবেদন',
    'শিক্ষকদের জন্য ডিজিটাল পোর্টাল ও মোবাইল অ্যাপ সুবিধা',
    'নিরাপদ ক্যাম্পাস ও শিক্ষার্থীবান্ধব পরিবেশ',
    'অভিভাবকদের সাথে নিয়মিত যোগাযোগ ও সমন্বয়',
    'স্বচ্ছ প্রশাসনিক কার্যক্রম ও শিক্ষার্থী মূল্যায়ন',
    'সহশিক্ষা কার্যক্রম ও প্রতিভা বিকাশের সুযোগ',
  ];

  principal = {
    name: 'প্রধান শিক্ষকের নাম',
    designation: 'অধ্যক্ষ / প্রধান শিক্ষক',
    image: this.principalImage,
    message:
      'শিক্ষা একটি জাতির উন্নতির মূল ভিত্তি। আমাদের লক্ষ্য শুধু শিক্ষার্থীদের পাঠ্যবইয়ের জ্ঞান প্রদান নয়, বরং তাদের নৈতিকতা, শৃঙ্খলা, সৃজনশীলতা ও নেতৃত্বের গুণাবলিতে সমৃদ্ধ করে গড়ে তোলা। আমরা একটি সুন্দর ও আধুনিক শিক্ষার পরিবেশ নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ।',
  };

  mission = {
    title: 'আমাদের লক্ষ্য',
    description:
      'প্রত্যেক শিক্ষার্থীর সুপ্ত প্রতিভা বিকশিত করে তাদের যুগোপযোগী জ্ঞান, নৈতিকতা ও আত্মবিশ্বাসে সমৃদ্ধ করা, যাতে তারা ভবিষ্যতের চ্যালেঞ্জ মোকাবিলায় সক্ষম হয়।',
  };

  vision = {
    title: 'আমাদের রূপকল্প',
    description:
      'একটি আধুনিক, স্বচ্ছ ও মানবিক শিক্ষাপ্রতিষ্ঠান হিসেবে নিজেদের প্রতিষ্ঠিত করা, যা মানসম্মত শিক্ষার মাধ্যমে সমাজ ও দেশের উন্নয়নে ভূমিকা রাখবে।',
  };
}