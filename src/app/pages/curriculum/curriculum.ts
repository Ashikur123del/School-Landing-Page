import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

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

@Component({
  selector: 'app-curriculum',
  imports: [RouterLink],
  templateUrl: './curriculum.html',
  styleUrl: './curriculum.css',
})
export class Curriculum {
  bannerImage =
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80';

  selectedStage = signal<CurriculumStage>('all');

  filterTabs: { key: CurriculumStage; label: string }[] = [
    { key: 'all', label: 'সকল স্তর (All)' },
    { key: 'primary-junior', label: 'প্রাথমিক ও জুনিয়র' },
    { key: 'secondary', label: 'মাধ্যমিক (SSC)' },
    { key: 'higher-secondary', label: 'উচ্চ মাধ্যমিক (HSC)' },
  ];

  stats = [
    {
      value: '03',
      label: 'শিক্ষা স্তর (Primary, SSC, HSC)',
      bgClass: 'bg-blue-50/70',
      textClass: 'text-blue-700',
    },
    {
      value: '03',
      label: 'কলেজ শাখা (বিজ্ঞান, মানবিক, ব্যবসায়)',
      bgClass: 'bg-emerald-50/70',
      textClass: 'text-emerald-700',
    },
    {
      value: 'ICT + Lab',
      label: 'তত্ত্ব ও ব্যবহারিক সমন্বয়',
      bgClass: 'bg-amber-50/80',
      textClass: 'text-amber-700',
    },
    {
      value: 'Regular',
      label: 'ধারাবাহিক মূল্যায়ন ও পরীক্ষা',
      bgClass: 'bg-indigo-50/70',
      textClass: 'text-indigo-700',
    },
  ];

  programs: AcademicProgram[] = [
    {
      id: 'primary-junior',
      stage: 'primary-junior',
      stageLabel: 'Foundational Stage',
      title: 'প্রাথমিক ও জুনিয়র পর্যায়',
      classes: 'শ্রেণি: প্রথম – অষ্টম',
      summary:
        'ভিত্তিমূলক পঠন-পাঠন, শুদ্ধ উচ্চারণ, গাণিতিক যুক্তি, নৈতিকতা এবং সৃজনশীল বিকাশের ওপর বিশেষ গুরুত্ব দেওয়া হয়।',
      coreSubjects: [
        'বাংলা ও ইংরেজি ভাষা',
        'গণিত ও সাধারণ বিজ্ঞান',
        'বাংলাদেশ ও বিশ্বপরিচয়',
        'ধর্ম ও নৈতিক শিক্ষা',
        'চারুকারু, শারীরিক শিক্ষা ও ডিজিটাল দক্ষতা',
      ],
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'secondary',
      stage: 'secondary',
      stageLabel: 'Secondary (SSC)',
      title: 'মাধ্যমিক পর্যায় (নবম–দশম শ্রেণি)',
      classes: 'শ্রেণি: নবম – দশম (SSC)',
      summary:
        'জাতীয় শিক্ষাক্রম অনুযায়ী বাধ্যতামূলক বিষয়গুলোর পাশাপাশি শিক্ষার্থীদের আগ্রহ ও মেধা অনুযায়ী শাখাভিত্তিক পাঠদান ও বোর্ড পরীক্ষার প্রস্তুতি নেওয়া হয়।',
      coreSubjects: [
        'বাংলা, ইংরেজি ও গণিত',
        'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
        'বাংলাদেশ ও বিশ্বপরিচয়',
        'ধর্ম ও নৈতিক শিক্ষা',
        'শাখাভিত্তিক বিষয় ও ব্যবহারিক ক্লাস',
      ],
      streams: ['বিজ্ঞান বিভাগ', 'মানবিক বিভাগ', 'ব্যবসায় শিক্ষা বিভাগ'],
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'higher-secondary',
      stage: 'higher-secondary',
      stageLabel: 'Higher Secondary (HSC)',
      title: 'উচ্চ মাধ্যমিক পর্যায় (একাদশ–দ্বাদশ শ্রেণি)',
      classes: 'শ্রেণি: একাদশ – দ্বাদশ (HSC)',
      summary:
        'উচ্চশিক্ষা ও ক্যারিয়ার গঠনের উপযোগী গভীর বিষয়ভিত্তিক জ্ঞান, ল্যাবরেটরি প্র্যাকটিক্যাল, নিয়মিত মডেল টেস্ট ও গাইডলাইন প্রদান করা হয়।',
      coreSubjects: [
        'বাংলা ও ইংরেজি',
        'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
        'বিভাগীয় আবশ্যিক ও ঐচ্ছিক বিষয়সমূহ',
        'ব্যবহারিক পরীক্ষা ও ল্যাব ওয়ার্ক',
      ],
      streams: ['বিজ্ঞান বিভাগ', 'মানবিক বিভাগ', 'ব্যবসায় শিক্ষা বিভাগ'],
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
  ];

  filteredPrograms = computed(() => {
    const current = this.selectedStage();
    if (current === 'all') {
      return this.programs;
    }
    return this.programs.filter((item) => item.stage === current);
  });

  assessmentGuidelines = [
    'নিয়মিত ক্লাস ওয়ার্ক (CW), হোম ওয়ার্ক (HW) এবং শ্রেণিকক্ষে অংশগ্রহণ মূল্যায়ন',
    'সাপ্তাহিক/মাসিক কুইজ, মডেল টেস্ট এবং নির্ধারিত সাময়িক পরীক্ষা',
    'বিজ্ঞান ও আইসিটি বিষয়ে নিয়মতান্ত্রিক ব্যবহারিক (Practical) মূল্যায়ন',
    'অভিভাবক-শিক্ষক সমন্বয়ের মাধ্যমে দুর্বল শিক্ষার্থীদের জন্য অতিরিক্ত সহায়তা',
  ];

  selectStage(stage: CurriculumStage): void {
    this.selectedStage.set(stage);
  }
}