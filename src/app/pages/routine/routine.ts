import { Component, computed, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type RoutineTab = 'class' | 'exam';
export type ShiftFilter = 'all' | 'Morning' | 'Day';
export type ClassFilter = 'all' | 'Six-Eight' | 'Nine-Ten' | 'College';

export interface ClassPeriodDto {
  periodId: string;
  periodNo: number;
  periodLabel: string;
  startTime: string;
  endTime: string;
  timeRange: string;
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  roomId: string;
  roomNo: string;
  isBreak?: boolean;
}

export interface WeeklyRoutineDto {
  routineId: string;
  academicYear: string;
  dayOfWeek: string;
  dayOrder: number;
  classId: string;
  classGroup: Exclude<ClassFilter, 'all'>;
  className: string;
  groupName?: string;
  shift: 'Morning' | 'Day';
  sectionId: string;
  sectionName: string;
  effectiveFrom: string;
  publishedAt: string;
  attachmentUrl?: string;
  periods: ClassPeriodDto[];
}

export interface ExamRoutineDto {
  examScheduleId: string;
  academicYear: string;
  examId: string;
  examName: string;
  examDate: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  timeRange: string;
  classId: string;
  classGroup: Exclude<ClassFilter, 'all'>;
  className: string;
  groupName?: string;
  shift: 'Morning' | 'Day';
  subjectCode: string;
  subjectName: string;
  buildingName: string;
  roomNo: string;
  invigilatorName?: string;
  attachmentUrl?: string;
}

@Component({
  selector: 'app-routine',
  imports: [RouterLink],
  templateUrl: './routine.html',
  styleUrl: './routine.css',
})
export class Routine implements OnInit {
  bannerImage =
    'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1600&q=80';

  academicYear = signal<string>('2026-2027');
  selectedExamName = signal<string>('all');
  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  activeTab = signal<RoutineTab>('class');
  selectedClass = signal<ClassFilter>('all');
  selectedShift = signal<ShiftFilter>('all');
  searchQuery = signal<string>('');
  selectedDayRoutine = signal<WeeklyRoutineDto | null>(null);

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

  weeklyRoutines = signal<WeeklyRoutineDto[]>([]);
  examRoutines = signal<ExamRoutineDto[]>([]);

  ngOnInit(): void {
    this.loadDummyData();
  }

  examNames = computed(() => {
    const names = new Set(this.examRoutines().map((e) => e.examName));
    return ['all', ...Array.from(names)];
  });

  hasActiveFilter = computed(() => {
    return (
      this.selectedClass() !== 'all' ||
      this.selectedShift() !== 'all' ||
      this.selectedExamName() !== 'all' ||
      this.searchQuery().trim().length > 0
    );
  });

  filteredWeeklyRoutines = computed(() => {
    const cls = this.selectedClass();
    const sh = this.selectedShift();
    const q = this.searchQuery().trim().toLowerCase();

    return this.weeklyRoutines()
      .filter((row) => {
        if (cls !== 'all' && row.classGroup !== cls) return false;
        if (sh !== 'all' && row.shift !== sh) return false;
        if (q) {
          const matchHeader =
            row.dayOfWeek.toLowerCase().includes(q) ||
            row.className.toLowerCase().includes(q) ||
            (row.groupName ?? '').toLowerCase().includes(q) ||
            row.sectionName.toLowerCase().includes(q);
          const matchPeriods = row.periods.some(
            (p) =>
              p.subjectName.toLowerCase().includes(q) ||
              p.subjectCode.toLowerCase().includes(q) ||
              p.teacherName.toLowerCase().includes(q) ||
              p.roomNo.toLowerCase().includes(q)
          );
          if (!matchHeader && !matchPeriods) return false;
        }
        return true;
      })
      .sort((a, b) => a.dayOrder - b.dayOrder);
  });

  filteredExamRoutines = computed(() => {
    const cls = this.selectedClass();
    const sh = this.selectedShift();
    const examName = this.selectedExamName();
    const q = this.searchQuery().trim().toLowerCase();

    return this.examRoutines().filter((item) => {
      if (cls !== 'all' && item.classGroup !== cls) return false;
      if (sh !== 'all' && item.shift !== sh) return false;
      if (examName !== 'all' && item.examName !== examName) return false;
      if (q) {
        const match =
          item.examName.toLowerCase().includes(q) ||
          item.subjectName.toLowerCase().includes(q) ||
          item.subjectCode.toLowerCase().includes(q) ||
          item.className.toLowerCase().includes(q) ||
          (item.groupName ?? '').toLowerCase().includes(q) ||
          item.examDate.toLowerCase().includes(q) ||
          item.buildingName.toLowerCase().includes(q) ||
          item.roomNo.toLowerCase().includes(q) ||
          (item.invigilatorName ?? '').toLowerCase().includes(q);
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

  selectExamName(name: string): void {
    this.selectedExamName.set(name);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  clearFilters(): void {
    this.selectedClass.set('all');
    this.selectedShift.set('all');
    this.selectedExamName.set('all');
    this.searchQuery.set('');
  }

  loadDummyData(): void {
    this.weeklyRoutines.set([
      {
        routineId: 'dummy-rt-6-8',
        academicYear: this.academicYear(),
        dayOfWeek: 'রবিবার',
        dayOrder: 1,
        classId: 'cls-08',
        classGroup: 'Six-Eight',
        className: 'অষ্টম শ্রেণি',
        shift: 'Morning',
        sectionId: 'sec-b',
        sectionName: 'খ',
        effectiveFrom: '২০২৬-০৭-০১',
        publishedAt: '২০২৬-১২-১০',
        periods: [
          {
            periodId: 'p-68-1',
            periodNo: 1,
            periodLabel: '১ম',
            startTime: '08:00',
            endTime: '08:45',
            timeRange: '০৮:০০ – ০৮:৪৫',
            subjectId: 'sub-101',
            subjectCode: '101',
            subjectName: 'বাংলা',
            teacherId: 'tch-1',
            teacherName: 'ডামি শিক্ষক ১',
            roomId: 'rm-204',
            roomNo: '২০৪',
          },
          {
            periodId: 'p-68-2',
            periodNo: 2,
            periodLabel: '২য়',
            startTime: '08:45',
            endTime: '09:30',
            timeRange: '০৮:৪৫ – ০৯:৩০',
            subjectId: 'sub-109',
            subjectCode: '109',
            subjectName: 'গণিত',
            teacherId: 'tch-2',
            teacherName: 'ডামি শিক্ষক ২',
            roomId: 'rm-204',
            roomNo: '২০৪',
          },
        ],
      },
      {
        routineId: 'dummy-rt-9-10',
        academicYear: this.academicYear(),
        dayOfWeek: 'সোমবার',
        dayOrder: 2,
        classId: 'cls-10',
        classGroup: 'Nine-Ten',
        className: 'দশম শ্রেণি',
        groupName: 'বিজ্ঞান',
        shift: 'Morning',
        sectionId: 'sec-a',
        sectionName: 'ক',
        effectiveFrom: '২০২৬-০৭-০১',
        publishedAt: '২০২৬-১২-১০',
        periods: [
          {
            periodId: 'p-910-1',
            periodNo: 1,
            periodLabel: '১ম',
            startTime: '08:00',
            endTime: '08:45',
            timeRange: '০৮:০০ – ০৮:৪৫',
            subjectId: 'sub-136',
            subjectCode: '136',
            subjectName: 'পদার্থবিজ্ঞান',
            teacherId: 'tch-3',
            teacherName: 'ডামি শিক্ষক ৩',
            roomId: 'rm-301',
            roomNo: '৩০১',
          },
        ],
      },
      {
        routineId: 'dummy-rt-college',
        academicYear: this.academicYear(),
        dayOfWeek: 'বুধবার',
        dayOrder: 4,
        classId: 'cls-11',
        classGroup: 'College',
        className: 'একাদশ শ্রেণি',
        groupName: 'বিজ্ঞান',
        shift: 'Day',
        sectionId: 'sec-a',
        sectionName: 'ক',
        effectiveFrom: '২০২৬-০৭-০১',
        publishedAt: '২০২৬-১২-১০',
        periods: [
          {
            periodId: 'p-col-1',
            periodNo: 1,
            periodLabel: '১ম',
            startTime: '12:30',
            endTime: '13:15',
            timeRange: '১২:৩০ – ০১:১৫',
            subjectId: 'sub-275',
            subjectCode: '275',
            subjectName: 'তথ্য ও যোগাযোগ প্রযুক্তি',
            teacherId: 'tch-4',
            teacherName: 'ডামি শিক্ষক ৪',
            roomId: 'rm-402',
            roomNo: 'ICT Lab',
          },
        ],
      },
    ]);

    this.examRoutines.set([
      {
        examScheduleId: 'dummy-ex-6-8',
        academicYear: this.academicYear(),
        examId: 'exam-1',
        examName: 'বার্ষিক পরীক্ষা',
        examDate: '০৪ জানুয়ারি ২০২৭',
        dayOfWeek: 'সোমবার',
        startTime: '10:00',
        endTime: '12:30',
        timeRange: '১০:০০ – ১২:৩০',
        classId: 'cls-6-8',
        classGroup: 'Six-Eight',
        className: 'ষষ্ঠ – অষ্টম',
        shift: 'Morning',
        subjectCode: '১০৯',
        subjectName: 'গণিত',
        buildingName: 'ভবন-২',
        roomNo: '২০১',
        invigilatorName: 'ডামি পরিদর্শক ১',
      },
      {
        examScheduleId: 'dummy-ex-9-10',
        academicYear: this.academicYear(),
        examId: 'exam-1',
        examName: 'বার্ষিক পরীক্ষা',
        examDate: '০৩ জানুয়ারি ২০২৭',
        dayOfWeek: 'রবিবার',
        startTime: '10:00',
        endTime: '13:00',
        timeRange: '১০:০০ – ০১:০০',
        classId: 'cls-9-10',
        classGroup: 'Nine-Ten',
        className: 'নবম – দশম',
        shift: 'Morning',
        subjectCode: '১০১',
        subjectName: 'বাংলা ১ম পত্র',
        buildingName: 'ভবন-১',
        roomNo: '৩০১',
        invigilatorName: 'ডামি পরিদর্শক ২',
      },
      {
        examScheduleId: 'dummy-ex-college',
        academicYear: this.academicYear(),
        examId: 'exam-1',
        examName: 'বার্ষিক পরীক্ষা',
        examDate: '০৬ জানুয়ারি ২০২৭',
        dayOfWeek: 'বুধবার',
        startTime: '13:30',
        endTime: '16:30',
        timeRange: '০১:৩০ – ০৪:৩০',
        classId: 'cls-11-12',
        classGroup: 'College',
        className: 'একাদশ – দ্বাদশ',
        shift: 'Day',
        subjectCode: '২৭৫',
        subjectName: 'তথ্য ও যোগাযোগ প্রযুক্তি',
        buildingName: 'ভবন-৩',
        roomNo: '৪০১',
        invigilatorName: 'ডামি পরিদর্শক ৩',
      },
    ]);
  }

  clearData(): void {
    this.weeklyRoutines.set([]);
    this.examRoutines.set([]);
  }

  openDayModal(row: WeeklyRoutineDto): void {
    this.selectedDayRoutine.set(row);
  }

  closeDayModal(): void {
    this.selectedDayRoutine.set(null);
  }

  printRoutine(): void {
    window.print();
  }

  downloadRoutine(row: WeeklyRoutineDto): void {
    const lines = [
      `শিক্ষাবর্ষ: ${row.academicYear}`,
      `শ্রেণি: ${row.className}${row.groupName ? ` (${row.groupName})` : ''}`,
      `শাখা: ${row.sectionName} | শিফট: ${row.shift} | দিন: ${row.dayOfWeek}`,
      `কার্যকর তারিখ: ${row.effectiveFrom}`,
      '',
      ...row.periods.map(
        (p) =>
          `${p.periodLabel} পিরিয়ড (${p.timeRange}) - [${p.subjectCode}] ${p.subjectName} | শিক্ষক: ${p.teacherName} | কক্ষ: ${p.roomNo}`
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `routine_${row.classId}_${row.sectionName}_${row.dayOrder}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}