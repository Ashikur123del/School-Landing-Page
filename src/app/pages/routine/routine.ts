import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type RoutineTab = 'class' | 'exam';
export type ShiftFilter = 'all' | 'Morning' | 'Day';
export type ClassFilter = 'all' | 'Six-Eight' | 'Nine-Ten' | 'College';

export interface ClassPeriod {
  period: string;
  time: string;
  subject: string;
  teacher: string;
  room: string;
}

export interface WeeklyRoutineRow {
  id: string;
  day: string;
  classGroup: Exclude<ClassFilter, 'all'>;
  classLabel: string;
  shift: 'Morning' | 'Day';
  section: string;
  periods: ClassPeriod[];
}

export interface ExamRoutineItem {
  id: string;
  date: string;
  day: string;
  time: string;
  classGroup: Exclude<ClassFilter, 'all'>;
  classLabel: string;
  shift: 'Morning' | 'Day';
  subjectCode: string;
  subjectName: string;
  room: string;
}

@Component({
  selector: 'app-routine',
  imports: [RouterLink],
  templateUrl: './routine.html',
  styleUrl: './routine.css',
})
export class Routine {
  bannerImage = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1600&q=80';

  activeTab = signal<RoutineTab>('class');
  selectedClass = signal<ClassFilter>('all');
  selectedShift = signal<ShiftFilter>('all');
  searchQuery = signal<string>('');
  selectedDayRoutine = signal<WeeklyRoutineRow | null>(null);

  classFilters: { key: ClassFilter; label: string }[] = [
    { key: 'all', label: 'সকল শ্রেণি' },
    { key: 'Six-Eight', label: 'ষষ্ঠ – অষ্টম' },
    { key: 'Nine-Ten', label: 'নবম – দশম' },
    { key: 'College', label: 'একাদশ – দ্বাদশ' },
  ];

  shiftFilters: { key: ShiftFilter; label: string }[] = [
    { key: 'all', label: 'সকল শিফট' },
    { key: 'Morning', label: 'Morning' },
    { key: 'Day', label: 'Day' },
  ];

  weeklyRoutines: WeeklyRoutineRow[] = [
    {
      id: 'rt-sun',
      day: 'রবিবার',
      classGroup: 'Nine-Ten',
      classLabel: 'দশম শ্রেণি (বিজ্ঞান)',
      shift: 'Morning',
      section: 'ক',
      periods: [
        { period: '১ম', time: '০৮:০০ – ০৮:৪৫', subject: 'বাংলা ১ম পত্র', teacher: 'মোঃ করিমুল হক', room: '৩০১' },
        { period: '২য়', time: '০৮:৪৫ – ০৯:৩০', subject: 'ইংরেজি ১ম পত্র', teacher: 'ফারহানা ইয়াসমিন', room: '৩০১' },
        { period: '৩য়', time: '০৯:৩০ – ১০:১৫', subject: 'সাধারণ গণিত', teacher: 'মোঃ শহিদুল ইসলাম', room: '৩০১' },
        { period: '৪র্থ', time: '১০:৩০ – ১১:১৫', subject: 'পদার্থবিজ্ঞান', teacher: 'ড. রফিকুল আলম', room: 'ল্যাব-১' },
      ],
    },
    {
      id: 'rt-mon',
      day: 'সোমবার',
      classGroup: 'Nine-Ten',
      classLabel: 'দশম শ্রেণি (বিজ্ঞান)',
      shift: 'Morning',
      section: 'ক',
      periods: [
        { period: '১ম', time: '০৮:০০ – ০৮:৪৫', subject: 'রসায়ন', teacher: 'নাসরিন আক্তার', room: 'ল্যাব-২' },
        { period: '২য়', time: '০৮:৪৫ – ০৯:৩০', subject: 'ইংরেজি ২য় পত্র', teacher: 'ফারহানা ইয়াসমিন', room: '৩০১' },
        { period: '৩য়', time: '০৯:৩০ – ১০:১৫', subject: 'বাংলা ২য় পত্র', teacher: 'মোঃ করিমুল হক', room: '৩০১' },
        { period: '৪র্থ', time: '১০:৩০ – ১১:১৫', subject: 'উচ্চতর গণিত', teacher: 'মোঃ শহিদুল ইসলাম', room: '৩০১' },
      ],
    },
    {
      id: 'rt-tue',
      day: 'মঙ্গলবার',
      classGroup: 'Six-Eight',
      classLabel: 'অষ্টম শ্রেণি',
      shift: 'Morning',
      section: 'খ',
      periods: [
        { period: '১ম', time: '০৮:০০ – ০৮:৪৫', subject: 'গণিত', teacher: 'তানভীর আহমেদ', room: '২০৪' },
        { period: '২য়', time: '০৮:৪৫ – ০৯:৩০', subject: 'বাংলা', teacher: 'সাবিনা ইয়াসমিন', room: '২০৪' },
        { period: '৩য়', time: '০৯:৩০ – ১০:১৫', subject: 'ইংরেজি', teacher: 'মাহমুদুল হাসান', room: '২০৪' },
        { period: '৪র্থ', time: '১০:৩০ – ১১:১৫', subject: 'বিজ্ঞান', teacher: 'কামরুন নাহার', room: '২০৪' },
      ],
    },
    {
      id: 'rt-wed',
      day: 'বুধবার',
      classGroup: 'College',
      classLabel: 'একাদশ শ্রেণি (বিজ্ঞান)',
      shift: 'Day',
      section: 'ক',
      periods: [
        { period: '১ম', time: '১২:৩০ – ০১:১৫', subject: 'পদার্থবিজ্ঞান ১ম', teacher: 'ড. রফিকুল আলম', room: '৪০২' },
        { period: '২য়', time: '০১:১৫ – ০২:০০', subject: 'উচ্চতর গণিত ১ম', teacher: 'মোঃ শহিদুল ইসলাম', room: '৪০২' },
        { period: '৩য়', time: '০২:০০ – ০২:৪৫', subject: 'তথ্য ও যোগাযোগ প্রযুক্তি', teacher: 'জাহিদুল ইসলাম', room: 'ICT Lab' },
        { period: '৪র্থ', time: '০৩:০০ – ০৩:৪৫', subject: 'ইংরেজি', teacher: 'ফারহানা ইয়াসমিন', room: '৪০২' },
      ],
    },
    {
      id: 'rt-thu',
      day: 'বৃহস্পতিবার',
      classGroup: 'College',
      classLabel: 'দ্বাদশ শ্রেণি (ব্যবসায় শিক্ষা)',
      shift: 'Day',
      section: 'গ',
      periods: [
        { period: '১ম', time: '১২:৩০ – ০১:১৫', subject: 'হিসাববিজ্ঞান ২য়', teacher: 'আনোয়ার হোসেন', room: '৪০৫' },
        { period: '২য়', time: '০১:১৫ – ০২:০০', subject: 'ফিন্যান্স ও ব্যাংকিং', teacher: 'শারমিন সুলতানা', room: '৪০৫' },
        { period: '৩য়', time: '০২:০০ – ০২:৪৫', subject: 'ব্যবসায় সংগঠন', teacher: 'আনোয়ার হোসেন', room: '৪০৫' },
        { period: '৪র্থ', time: '০৩:০০ – ০৩:৪৫', subject: 'বাংলা', teacher: 'মোঃ করিমুল হক', room: '৪০৫' },
      ],
    },
  ];

  examRoutines: ExamRoutineItem[] = [
    {
      id: 'ex-1',
      date: '০৩ জানুয়ারি ২০২৭',
      day: 'রবিবার',
      time: '১০:০০ – ০১:০০',
      classGroup: 'Nine-Ten',
      classLabel: 'নবম – দশম',
      shift: 'Morning',
      subjectCode: '১০১',
      subjectName: 'বাংলা ১ম পত্র',
      room: 'ভবন-১ (৩০১–৩০৫)',
    },
    {
      id: 'ex-2',
      date: '০৫ জানুয়ারি ২০২৭',
      day: 'মঙ্গলবার',
      time: '১০:০০ – ০১:০০',
      classGroup: 'Nine-Ten',
      classLabel: 'নবম – দশম',
      shift: 'Morning',
      subjectCode: '১০৭',
      subjectName: 'ইংরেজি ১ম পত্র',
      room: 'ভবন-১ (৩০১–৩০৫)',
    },
    {
      id: 'ex-3',
      date: '০৪ জানুয়ারি ২০২৭',
      day: 'সোমবার',
      time: '১০:০০ – ১২:৩০',
      classGroup: 'Six-Eight',
      classLabel: 'ষষ্ঠ – অষ্টম',
      shift: 'Morning',
      subjectCode: '১০৯',
      subjectName: 'গণিত',
      room: 'ভবন-২ (২০১–২০৬)',
    },
    {
      id: 'ex-4',
      date: '০৬ জানুয়ারি ২০২৭',
      day: 'বুধবার',
      time: '০১:৩০ – ০৪:৩০',
      classGroup: 'College',
      classLabel: 'একাদশ – দ্বাদশ',
      shift: 'Day',
      subjectCode: '২৭৫',
      subjectName: 'তথ্য ও যোগাযোগ প্রযুক্তি',
      room: 'ভবন-৩ (৪০১–৪০৬)',
    },
  ];


  hasActiveFilter = computed(() => {
    return (
      this.selectedClass() !== 'all' || this.selectedShift() !== 'all' || this.searchQuery().trim().length > 0
    );
  });


  filteredWeeklyRoutines = computed(() => {
    const cls = this.selectedClass();
    const sh = this.selectedShift();
    const q = this.searchQuery().trim().toLowerCase();

    return this.weeklyRoutines.filter((row) => {
      if (cls !== 'all' && row.classGroup !== cls) return false;
      if (sh !== 'all' && row.shift !== sh) return false;
      if (q) {
        const matchHeader =
          row.day.toLowerCase().includes(q) ||
          row.classLabel.toLowerCase().includes(q) ||
          row.section.toLowerCase().includes(q);
        const matchPeriods = row.periods.some(
          (p) =>
            p.subject.toLowerCase().includes(q) ||
            p.teacher.toLowerCase().includes(q) ||
            p.room.toLowerCase().includes(q)
        );
        if (!matchHeader && !matchPeriods) return false;
      }
      return true;
    });
  });




  filteredExamRoutines = computed(() => {
    const cls = this.selectedClass();
    const sh = this.selectedShift();
    const q = this.searchQuery().trim().toLowerCase();

    return this.examRoutines.filter((item) => {
      if (cls !== 'all' && item.classGroup !== cls) return false;
      if (sh !== 'all' && item.shift !== sh) return false;
      if (q) {
        const match =
          item.subjectName.toLowerCase().includes(q) ||
          item.subjectCode.toLowerCase().includes(q) ||
          item.classLabel.toLowerCase().includes(q) ||
          item.date.toLowerCase().includes(q) ||
          item.room.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  });

  setTab(tab: RoutineTab): void {
    this.activeTab.set(tab);
  }

  selectClass(cls: ClassFilter): void {
    this.selectedClass.set(cls);
  }

  selectShift(sh: ShiftFilter): void {
    this.selectedShift.set(sh);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  clearFilters(): void {
    this.selectedClass.set('all');
    this.selectedShift.set('all');
    this.searchQuery.set('');
  }

  openDayModal(row: WeeklyRoutineRow): void {
    this.selectedDayRoutine.set(row);
  }

  closeDayModal(): void {
    this.selectedDayRoutine.set(null);
  }

  printRoutine(): void {
    window.print();
  }
}