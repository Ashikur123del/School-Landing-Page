import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type ExamTypeFilter = 'all' | 'বার্ষিক পরীক্ষা' | 'অর্ধবার্ষিক পরীক্ষা' | 'প্রাক-নির্বাচনী';
export type ResultClassFilter = 'all' | 'class-6-8' | 'class-9-10' | 'hsc';

export interface SubjectMark {
  subjectName: string;
  marks: number;
  maxMarks: number;
  grade: string;
  gpa: number;
}

export interface StudentResultRecord {
  id: string;
  roll: string;
  studentId: string;
  studentName: string;
  className: string;
  classGroup: Exclude<ResultClassFilter, 'all'>;
  groupLabel: string;
  examName: Exclude<ExamTypeFilter, 'all'>;
  examYear: string;
  gpa: number;
  grade: string;
  totalMarks: number;
  status: 'Passed' | 'Failed';
  subjects: SubjectMark[];
}

@Component({
  selector: 'app-result-info',
  imports: [RouterLink],
  templateUrl: './result-info.html',
  styleUrl: './result-info.css',
})
export class ResultInfo {
  bannerImage =
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=80';

  selectedExam = signal<ExamTypeFilter>('all');
  selectedClass = signal<ResultClassFilter>('all');
  selectedYear = signal<string>('2026');
  searchQuery = signal<string>('');
  selectedResult = signal<StudentResultRecord | null>(null);

  examFilters: { key: ExamTypeFilter; label: string }[] = [
    { key: 'all', label: 'সকল পরীক্ষা' },
    { key: 'বার্ষিক পরীক্ষা', label: 'বার্ষিক পরীক্ষা' },
    { key: 'অর্ধবার্ষিক পরীক্ষা', label: 'অর্ধবার্ষিক পরীক্ষা' },
    { key: 'প্রাক-নির্বাচনী', label: 'প্রাক-নির্বাচনী' },
  ];

  classFilters: { key: ResultClassFilter; label: string }[] = [
    { key: 'all', label: 'সকল শ্রেণি' },
    { key: 'class-6-8', label: 'ষষ্ঠ – অষ্টম শ্রেণি' },
    { key: 'class-9-10', label: 'নবম – দশম শ্রেণি' },
    { key: 'hsc', label: 'একাদশ – দ্বাদশ (কলেজ)' },
  ];

  years: string[] = ['2026', '2025'];

  results: StudentResultRecord[] = [
    {
      id: 'res-1',
      roll: '01',
      studentId: 'AKC-2026-101',
      studentName: 'আরিফুল ইসলাম',
      className: 'দশম শ্রেণি (শাখা: ক)',
      classGroup: 'class-9-10',
      groupLabel: 'নবম – দশম • বিজ্ঞান',
      examName: 'বার্ষিক পরীক্ষা',
      examYear: '2026',
      gpa: 5.0,
      grade: 'A+',
      totalMarks: 568,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা ১ম ও ২য় পত্র', marks: 176, maxMarks: 200, grade: 'A+', gpa: 5.0 },
        { subjectName: 'ইংরেজি ১ম ও ২য় পত্র', marks: 174, maxMarks: 200, grade: 'A+', gpa: 5.0 },
        { subjectName: 'সাধারণ গণিত', marks: 94, maxMarks: 100, grade: 'A+', gpa: 5.0 },
        { subjectName: 'পদার্থবিজ্ঞান ও রসায়ন', marks: 124, maxMarks: 150, grade: 'A+', gpa: 5.0 },
      ],
    },
    {
      id: 'res-2',
      roll: '04',
      studentId: 'AKC-2026-104',
      studentName: 'সাদিয়া আফরিন',
      className: 'একাদশ শ্রেণি (শাখা: খ)',
      classGroup: 'hsc',
      groupLabel: 'একাদশ – দ্বাদশ • বিজ্ঞান',
      examName: 'বার্ষিক পরীক্ষা',
      examYear: '2026',
      gpa: 4.83,
      grade: 'A+',
      totalMarks: 542,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা', marks: 162, maxMarks: 200, grade: 'A', gpa: 4.5 },
        { subjectName: 'ইংরেজি', marks: 168, maxMarks: 200, grade: 'A+', gpa: 5.0 },
        { subjectName: 'উচ্চতর গণিত', marks: 86, maxMarks: 100, grade: 'A+', gpa: 5.0 },
        { subjectName: 'পদার্থবিজ্ঞান', marks: 126, maxMarks: 150, grade: 'A+', gpa: 5.0 },
      ],
    },
    {
      id: 'res-3',
      roll: '07',
      studentId: 'AKC-2026-107',
      studentName: 'মেহেদী হাসান',
      className: 'অষ্টম শ্রেণি (শাখা: ক)',
      classGroup: 'class-6-8',
      groupLabel: 'ষষ্ঠ – অষ্টম • সাধারণ',
      examName: 'অর্ধবার্ষিক পরীক্ষা',
      examYear: '2026',
      gpa: 4.5,
      grade: 'A',
      totalMarks: 472,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা', marks: 148, maxMarks: 200, grade: 'A', gpa: 4.0 },
        { subjectName: 'ইংরেজি', marks: 156, maxMarks: 200, grade: 'A', gpa: 4.5 },
        { subjectName: 'গণিত', marks: 84, maxMarks: 100, grade: 'A+', gpa: 5.0 },
        { subjectName: 'বিজ্ঞান ও বাংলাদেশ ও বিশ্বপরিচয়', marks: 84, maxMarks: 100, grade: 'A', gpa: 4.5 },
      ],
    },
    {
      id: 'res-4',
      roll: '11',
      studentId: 'AKC-2026-111',
      studentName: 'তাসনিম জাহান',
      className: 'দ্বাদশ শ্রেণি (শাখা: ক)',
      classGroup: 'hsc',
      groupLabel: 'একাদশ – দ্বাদশ • মানবিক',
      examName: 'প্রাক-নির্বাচনী',
      examYear: '2026',
      gpa: 4.75,
      grade: 'A',
      totalMarks: 518,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা', marks: 164, maxMarks: 200, grade: 'A', gpa: 4.5 },
        { subjectName: 'ইংরেজি', marks: 160, maxMarks: 200, grade: 'A', gpa: 4.5 },
        { subjectName: 'ইতিহাস', marks: 98, maxMarks: 120, grade: 'A+', gpa: 5.0 },
        { subjectName: 'পৌরনীতি ও সুশাসন', marks: 96, maxMarks: 120, grade: 'A+', gpa: 5.0 },
      ],
    },
    {
      id: 'res-5',
      roll: '15',
      studentId: 'AKC-2026-115',
      studentName: 'রাকিবুল হাসান',
      className: 'নবম শ্রেণি (শাখা: খ)',
      classGroup: 'class-9-10',
      groupLabel: 'নবম – দশম • ব্যবসায় শিক্ষা',
      examName: 'বার্ষিক পরীক্ষা',
      examYear: '2026',
      gpa: 4.25,
      grade: 'A',
      totalMarks: 446,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা', marks: 142, maxMarks: 200, grade: 'A-', gpa: 3.5 },
        { subjectName: 'ইংরেজি', marks: 144, maxMarks: 200, grade: 'A-', gpa: 4.0 },
        { subjectName: 'হিসাববিজ্ঞান', marks: 82, maxMarks: 100, grade: 'A+', gpa: 5.0 },
        { subjectName: 'ফিন্যান্স ও ব্যাংকিং', marks: 78, maxMarks: 100, grade: 'A', gpa: 4.5 },
      ],
    },
    {
      id: 'res-6',
      roll: '19',
      studentId: 'AKC-2026-119',
      studentName: 'মালিহা তাবাসসুম',
      className: 'ষষ্ঠ শ্রেণি (শাখা: ক)',
      classGroup: 'class-6-8',
      groupLabel: 'ষষ্ঠ – অষ্টম • সাধারণ',
      examName: 'বার্ষিক পরীক্ষা',
      examYear: '2026',
      gpa: 5.0,
      grade: 'A+',
      totalMarks: 492,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা', marks: 172, maxMarks: 200, grade: 'A+', gpa: 5.0 },
        { subjectName: 'ইংরেজি', marks: 170, maxMarks: 200, grade: 'A+', gpa: 5.0 },
        { subjectName: 'গণিত', marks: 90, maxMarks: 100, grade: 'A+', gpa: 5.0 },
        { subjectName: 'বিজ্ঞান', marks: 60, maxMarks: 70, grade: 'A+', gpa: 5.0 },
      ],
    },
    {
      id: 'res-7',
      roll: '23',
      studentId: 'AKC-2025-123',
      studentName: 'সাব্বির আহমেদ',
      className: 'একাদশ শ্রেণি (শাখা: গ)',
      classGroup: 'hsc',
      groupLabel: 'একাদশ – দ্বাদশ • ব্যবসায় শিক্ষা',
      examName: 'বার্ষিক পরীক্ষা',
      examYear: '2025',
      gpa: 4.4,
      grade: 'A',
      totalMarks: 468,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা', marks: 146, maxMarks: 200, grade: 'A-', gpa: 4.0 },
        { subjectName: 'ইংরেজি', marks: 152, maxMarks: 200, grade: 'A', gpa: 4.5 },
        { subjectName: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা', marks: 86, maxMarks: 100, grade: 'A+', gpa: 5.0 },
        { subjectName: 'হিসাববিজ্ঞান', marks: 84, maxMarks: 100, grade: 'A', gpa: 4.0 },
      ],
    },
    {
      id: 'res-8',
      roll: '28',
      studentId: 'AKC-2025-128',
      studentName: 'নাবিলা রহমান',
      className: 'দশম শ্রেণি (শাখা: ক)',
      classGroup: 'class-9-10',
      groupLabel: 'নবম – দশম • মানবিক',
      examName: 'অর্ধবার্ষিক পরীক্ষা',
      examYear: '2025',
      gpa: 4.67,
      grade: 'A',
      totalMarks: 498,
      status: 'Passed',
      subjects: [
        { subjectName: 'বাংলা', marks: 158, maxMarks: 200, grade: 'A', gpa: 4.5 },
        { subjectName: 'ইংরেজি', marks: 162, maxMarks: 200, grade: 'A', gpa: 4.5 },
        { subjectName: 'ভূগোল ও পরিবেশ', marks: 90, maxMarks: 100, grade: 'A+', gpa: 5.0 },
        { subjectName: 'অর্থনীতি', marks: 88, maxMarks: 100, grade: 'A+', gpa: 5.0 },
      ],
    },
  ];

  hasActiveFilter = computed(() => {
    return (
      this.selectedExam() !== 'all' ||
      this.selectedClass() !== 'all' ||
      this.selectedYear() !== '2026' ||
      this.searchQuery().trim().length > 0
    );
  });

  filteredResults = computed(() => {
    const exam = this.selectedExam();
    const cls = this.selectedClass();
    const year = this.selectedYear();
    const q = this.searchQuery().trim().toLowerCase();

    return this.results.filter((item) => {
      const matchesExam = exam === 'all' || item.examName === exam;
      const matchesClass = cls === 'all' || item.classGroup === cls;
      const matchesYear = !year || item.examYear === year;
      const matchesQuery =
        !q ||
        item.studentName.toLowerCase().includes(q) ||
        item.studentId.toLowerCase().includes(q) ||
        item.roll.toLowerCase().includes(q) ||
        item.className.toLowerCase().includes(q);

      return matchesExam && matchesClass && matchesYear && matchesQuery;
    });
  });

  passRate = computed(() => {
    const list = this.filteredResults();
    if (list.length === 0) {
      return '০%';
    }
    const passedCount = list.filter((r) => r.status === 'Passed').length;
    const rate = Math.round((passedCount / list.length) * 100);
    return `${rate}%`;
  });

  gpaPlusCount = computed(() => {
    return this.filteredResults().filter((r) => r.gpa === 5.0).length;
  });

  selectExam(exam: ExamTypeFilter): void {
    this.selectedExam.set(exam);
  }

  selectClass(cls: ResultClassFilter): void {
    this.selectedClass.set(cls);
  }

  onYearChange(year: string): void {
    this.selectedYear.set(year);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  openResultModal(result: StudentResultRecord): void {
    this.selectedResult.set(result);
  }

  closeResultModal(): void {
    this.selectedResult.set(null);
  }

  clearFilters(): void {
    this.selectedExam.set('all');
    this.selectedClass.set('all');
    this.selectedYear.set('2026');
    this.searchQuery.set('');
  }
}