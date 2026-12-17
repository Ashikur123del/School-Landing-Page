import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type TeacherDepartment = 'all' | 'science' | 'humanities' | 'business' | 'ict-languages';

export interface TeacherMember {
  id: string;
  name: string;
  designation: string;
  department: Exclude<TeacherDepartment, 'all'>;
  departmentLabel: string;
  subject: string;
  shift: string;
  indexNo: string;
  image: string;
}

@Component({
  selector: 'app-teacher',
  imports: [RouterLink],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css',
})
export class Teacher {
  bannerImage =
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80';

  selectedDepartment = signal<TeacherDepartment>('all');
  searchQuery = signal<string>('');

  departments: { key: TeacherDepartment; label: string }[] = [
    { key: 'all', label: 'সকল শিক্ষক (All)' },
    { key: 'science', label: 'বিজ্ঞান বিভাগ' },
    { key: 'humanities', label: 'মানবিক বিভাগ' },
    { key: 'business', label: 'ব্যবসায় শিক্ষা' },
    { key: 'ict-languages', label: 'আইসিটি ও ভাষা' },
  ];

  teachers: TeacherMember[] = [
    {
      id: 't-101',
      name: 'মোঃ রফিকুল ইসলাম',
      designation: 'অধ্যক্ষ / প্রধান শিক্ষক',
      department: 'humanities',
      departmentLabel: 'প্রশাসন ও মানবিক',
      subject: 'বাংলা ও প্রশাসন',
      shift: 'প্রভাত ও দিবা',
      indexNo: 'IDX-1001',
      image:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 't-102',
      name: 'ড. নাজমুল হক',
      designation: 'সহকারী অধ্যাপক',
      department: 'science',
      departmentLabel: 'বিজ্ঞান বিভাগ',
      subject: 'পদার্থবিজ্ঞান',
      shift: 'দিবা শিফট',
      indexNo: 'IDX-1002',
      image:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 't-103',
      name: 'ফারহানা ইয়াসমিন',
      designation: 'সিনিয়র শিক্ষক',
      department: 'science',
      departmentLabel: 'বিজ্ঞান বিভাগ',
      subject: 'রসায়ন ও জীববিজ্ঞান',
      shift: 'প্রভাত শিফট',
      indexNo: 'IDX-1003',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 't-104',
      name: 'তানভীর আহমেদ',
      designation: 'প্রভাষক',
      department: 'business',
      departmentLabel: 'ব্যবসায় শিক্ষা',
      subject: 'হিসাববিজ্ঞান ও ফিন্যান্স',
      shift: 'দিবা শিফট',
      indexNo: 'IDX-1004',
      image:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 't-105',
      name: 'সাবিনা আক্তার',
      designation: 'সিনিয়র শিক্ষক',
      department: 'humanities',
      departmentLabel: 'মানবিক বিভাগ',
      subject: 'ইতিহাস ও পৌরনীতি',
      shift: 'প্রভাত শিফট',
      indexNo: 'IDX-1005',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 't-106',
      name: 'মাহমুদুল হাসান',
      designation: 'প্রভাষক',
      department: 'ict-languages',
      departmentLabel: 'আইসিটি ও ভাষা',
      subject: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
      shift: 'প্রভাত ও দিবা',
      indexNo: 'IDX-1006',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 't-107',
      name: 'নুসরাত জাহান',
      designation: 'সহকারী শিক্ষক',
      department: 'ict-languages',
      departmentLabel: 'আইসিটি ও ভাষা',
      subject: 'ইংরেজি ভাষা ও সাহিত্য',
      shift: 'দিবা শিফট',
      indexNo: 'IDX-1007',
      image:
        'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 't-108',
      name: 'কাজী মিজানুর রহমান',
      designation: 'সহকারী অধ্যাপক',
      department: 'business',
      departmentLabel: 'ব্যবসায় শিক্ষা',
      subject: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা',
      shift: 'প্রভাত শিফট',
      indexNo: 'IDX-1008',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    },
  ];

  filteredTeachers = computed(() => {
    const dept = this.selectedDepartment();
    const q = this.searchQuery().trim().toLowerCase();

    return this.teachers.filter((t) => {
      const matchesDept = dept === 'all' || t.department === dept;
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.designation.toLowerCase().includes(q) ||
        t.indexNo.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  });

  selectDepartment(dept: TeacherDepartment): void {
    this.selectedDepartment.set(dept);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  clearFilters(): void {
    this.selectedDepartment.set('all');
    this.searchQuery.set('');
  }
}