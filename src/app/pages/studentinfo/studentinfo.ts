import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type StudentClassFilter = 'all' | 'class-6-8' | 'class-9-10' | 'hsc';
export type ShiftFilter = 'all' | 'প্রভাত শিফট' | 'দিবা শিফট';
export type RollSortOrder = 'asc' | 'desc';

export interface StudentRecord {
  id: string;
  roll: string;
  studentId: string;
  name: string;
  className: string;
  groupOrSection: Exclude<StudentClassFilter, 'all'>;
  groupLabel: string;
  shift: 'প্রভাত শিফট' | 'দিবা শিফট';
  guardianName: string;
  guardianPhone: string;
  attendanceRate: string;
  status: 'Active' | 'Regular';
}

@Component({
  selector: 'app-studentinfo',
  imports: [RouterLink],
  templateUrl: './studentinfo.html',
  styleUrl: './studentinfo.css',
})
export class Studentinfo {
  bannerImage =
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80';

  selectedGroup = signal<StudentClassFilter>('all');
  selectedShift = signal<ShiftFilter>('all');
  rollSort = signal<RollSortOrder>('asc');
  searchQuery = signal<string>('');
  selectedStudent = signal<StudentRecord | null>(null);

  classFilters: { key: StudentClassFilter; label: string }[] = [
    { key: 'all', label: 'সকল শিক্ষার্থী' },
    { key: 'class-6-8', label: 'ষষ্ঠ – অষ্টম শ্রেণি' },
    { key: 'class-9-10', label: 'নবম – দশম শ্রেণি' },
    { key: 'hsc', label: 'একাদশ – দ্বাদশ (কলেজ)' },
  ];

  shiftFilters: { key: ShiftFilter; label: string }[] = [
    { key: 'all', label: 'সকল শিফট' },
    { key: 'প্রভাত শিফট', label: 'প্রভাত শিফট' },
    { key: 'দিবা শিফট', label: 'দিবা শিফট' },
  ];

  students: StudentRecord[] = [
    {
      id: 'st-1',
      roll: '01',
      studentId: 'AKC-2026-101',
      name: 'আরিফুল ইসলাম',
      className: 'দশম শ্রেণি (শাখা: ক)',
      groupOrSection: 'class-9-10',
      groupLabel: 'নবম – দশম • বিজ্ঞান',
      shift: 'প্রভাত শিফট',
      guardianName: 'মোঃ শহিদুল ইসলাম',
      guardianPhone: '017XX-XXXXXX',
      attendanceRate: '৯৪%',
      status: 'Active',
    },
    {
      id: 'st-2',
      roll: '04',
      studentId: 'AKC-2026-104',
      name: 'সাদিয়া আফরিন',
      className: 'একাদশ শ্রেণি (শাখা: খ)',
      groupOrSection: 'hsc',
      groupLabel: 'একাদশ – দ্বাদশ • বিজ্ঞান',
      shift: 'দিবা শিফট',
      guardianName: 'মোঃ কামাল হোসেন',
      guardianPhone: '018XX-XXXXXX',
      attendanceRate: '৯৬%',
      status: 'Active',
    },
    {
      id: 'st-3',
      roll: '07',
      studentId: 'AKC-2026-107',
      name: 'মেহেদী হাসান',
      className: 'অষ্টম শ্রেণি (শাখা: ক)',
      groupOrSection: 'class-6-8',
      groupLabel: 'ষষ্ঠ – অষ্টম • সাধারণ',
      shift: 'প্রভাত শিফট',
      guardianName: 'মোঃ জাহাঙ্গীর আলম',
      guardianPhone: '019XX-XXXXXX',
      attendanceRate: '৯১%',
      status: 'Regular',
    },
    {
      id: 'st-4',
      roll: '11',
      studentId: 'AKC-2026-111',
      name: 'তাসনিম জাহান',
      className: 'দ্বাদশ শ্রেণি (শাখা: ক)',
      groupOrSection: 'hsc',
      groupLabel: 'একাদশ – দ্বাদশ • মানবিক',
      shift: 'দিবা শিফট',
      guardianName: 'মোঃ মিজানুর রহমান',
      guardianPhone: '016XX-XXXXXX',
      attendanceRate: '৯৫%',
      status: 'Active',
    },
    {
      id: 'st-5',
      roll: '15',
      studentId: 'AKC-2026-115',
      name: 'রাকিবুল হাসান',
      className: 'নবম শ্রেণি (শাখা: খ)',
      groupOrSection: 'class-9-10',
      groupLabel: 'নবম – দশম • ব্যবসায় শিক্ষা',
      shift: 'প্রভাত শিফট',
      guardianName: 'মোঃ আনোয়ার হোসেন',
      guardianPhone: '015XX-XXXXXX',
      attendanceRate: '৮৯%',
      status: 'Regular',
    },
    {
      id: 'st-6',
      roll: '19',
      studentId: 'AKC-2026-119',
      name: 'মালিহা তাবাসসুম',
      className: 'ষষ্ঠ শ্রেণি (শাখা: ক)',
      groupOrSection: 'class-6-8',
      groupLabel: 'ষষ্ঠ – অষ্টম • সাধারণ',
      shift: 'প্রভাত শিফট',
      guardianName: 'মোঃ ফারুক আহমেদ',
      guardianPhone: '017XX-XXXXXX',
      attendanceRate: '৯৭%',
      status: 'Active',
    },
    {
      id: 'st-7',
      roll: '23',
      studentId: 'AKC-2026-123',
      name: 'সাব্বির আহমেদ',
      className: 'একাদশ শ্রেণি (শাখা: গ)',
      groupOrSection: 'hsc',
      groupLabel: 'একাদশ – দ্বাদশ • ব্যবসায় শিক্ষা',
      shift: 'দিবা শিফট',
      guardianName: 'মোঃ রফিকুল ইসলাম',
      guardianPhone: '018XX-XXXXXX',
      attendanceRate: '৯২%',
      status: 'Active',
    },
    {
      id: 'st-8',
      roll: '28',
      studentId: 'AKC-2026-128',
      name: 'নাবিলা রহমান',
      className: 'দশম শ্রেণি (শাখা: ক)',
      groupOrSection: 'class-9-10',
      groupLabel: 'নবম – দশম • মানবিক',
      shift: 'দিবা শিফট',
      guardianName: 'মোঃ নজরুল ইসলাম',
      guardianPhone: '019XX-XXXXXX',
      attendanceRate: '৯৩%',
      status: 'Regular',
    },
  ];

  hasActiveFilter = computed(() => {
    return (
      this.selectedGroup() !== 'all' ||
      this.selectedShift() !== 'all' ||
      this.searchQuery().trim().length > 0
    );
  });

  filteredStudents = computed(() => {
    const group = this.selectedGroup();
    const shift = this.selectedShift();
    const order = this.rollSort();
    const q = this.searchQuery().trim().toLowerCase();

    const list = this.students.filter((st) => {
      const matchesGroup = group === 'all' || st.groupOrSection === group;
      const matchesShift = shift === 'all' || st.shift === shift;
      const matchesQuery =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.studentId.toLowerCase().includes(q) ||
        st.roll.toLowerCase().includes(q) ||
        st.className.toLowerCase().includes(q) ||
        st.guardianName.toLowerCase().includes(q);
      return matchesGroup && matchesShift && matchesQuery;
    });

    return [...list].sort((a, b) => {
      const numA = Number(a.roll) || 0;
      const numB = Number(b.roll) || 0;
      return order === 'asc' ? numA - numB : numB - numA;
    });
  });

  selectGroup(group: StudentClassFilter): void {
    this.selectedGroup.set(group);
  }

  selectShift(shift: ShiftFilter): void {
    this.selectedShift.set(shift);
  }

  toggleRollSort(): void {
    this.rollSort.update((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  openStudentModal(student: StudentRecord): void {
    this.selectedStudent.set(student);
  }

  closeStudentModal(): void {
    this.selectedStudent.set(null);
  }

  clearFilters(): void {
    this.selectedGroup.set('all');
    this.selectedShift.set('all');
    this.rollSort.set('asc');
    this.searchQuery.set('');
  }
}