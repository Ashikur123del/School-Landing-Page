import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type RollSortOrder = 'asc' | 'desc';

export interface StudentRecord {
  id: string;
  roll: string;
  studentId: string;
  name: string;
  image: string;
  session: string;
  version: 'Bangla' | 'English';
  shift: 'Day' | 'Morning';
  className: string;
  group: 'Science' | 'Humanities' | 'Business Studies' | 'General';
  section: 'A' | 'B' | 'C' | 'D' | 'E';
  guardianName: string;
  guardianPhone: string;
  attendanceRate: string;
  status: 'Active' | 'Regular';
}

export interface SearchCriteria {
  version: string;
  session: string;
  shift: string;
  className: string;
  group: string;
  section: string;
  query: string;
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

  versions: string[] = ['Bangla', 'English'];
  sessions: string[] = ['2026', '2025', '2024', '2022'];
  shifts: string[] = ['Day', 'Morning'];
  classes: string[] = ['Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  groups: string[] = ['General', 'Science', 'Humanities', 'Business Studies'];
  sections: string[] = ['A', 'B', 'C', 'D', 'E'];

  selectedVersion = signal<string>('');
  selectedSession = signal<string>('');
  selectedShift = signal<string>('');
  selectedClass = signal<string>('');
  selectedGroup = signal<string>('');
  selectedSection = signal<string>('');
  searchInput = signal<string>('');
  rollSort = signal<RollSortOrder>('asc');

  appliedCriteria = signal<SearchCriteria>({
    version: '',
    session: '',
    shift: '',
    className: '',
    group: '',
    section: '',
    query: '',
  });

  selectedStudent = signal<StudentRecord | null>(null);

  private defaultAvatar =
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80';

  students: StudentRecord[] = [
    {
      id: 'st-199',
      roll: '199',
      studentId: 'AKC-2026-199',
      name: 'Mst. Nusrat Jahan',
      image:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      session: '2026',
      version: 'Bangla',
      shift: 'Day',
      className: 'Ten',
      group: 'Science',
      section: 'C',
      guardianName: 'মোঃ শহিদুল ইসলাম',
      guardianPhone: '017XX-XXXXXX',
      attendanceRate: '৯৫%',
      status: 'Active',
    },
    {
      id: 'st-315',
      roll: '315',
      studentId: 'AKC-2026-315',
      name: 'Maysha Afrin',
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      session: '2026',
      version: 'Bangla',
      shift: 'Day',
      className: 'Ten',
      group: 'Science',
      section: 'E',
      guardianName: 'মোঃ কামাল হোসেন',
      guardianPhone: '018XX-XXXXXX',
      attendanceRate: '৯৩%',
      status: 'Active',
    },
    {
      id: 'st-322',
      roll: '322',
      studentId: 'AKC-2026-322',
      name: 'M.S Nishat Tasnime',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
      session: '2026',
      version: 'Bangla',
      shift: 'Day',
      className: 'Ten',
      group: 'Science',
      section: 'E',
      guardianName: 'মোঃ জাহাঙ্গীর আলম',
      guardianPhone: '019XX-XXXXXX',
      attendanceRate: '৯১%',
      status: 'Regular',
    },
    {
      id: 'st-046',
      roll: '46',
      studentId: 'AKC-2026-046',
      name: 'Nabiha Tasnim Belayeti',
      image:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      session: '2026',
      version: 'Bangla',
      shift: 'Day',
      className: 'Nine',
      group: 'Humanities',
      section: 'A',
      guardianName: 'মোঃ মিজানুর রহমান',
      guardianPhone: '016XX-XXXXXX',
      attendanceRate: '৯৬%',
      status: 'Active',
    },
    {
      id: 'st-112',
      roll: '112',
      studentId: 'AKC-2026-112',
      name: 'Ariful Islam',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      session: '2026',
      version: 'Bangla',
      shift: 'Morning',
      className: 'Eleven',
      group: 'Science',
      section: 'B',
      guardianName: 'মোঃ রফিকুল ইসলাম',
      guardianPhone: '017XX-XXXXXX',
      attendanceRate: '৯৪%',
      status: 'Active',
    },
    {
      id: 'st-208',
      roll: '208',
      studentId: 'AKC-2025-208',
      name: 'Sabbir Ahmed',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      session: '2025',
      version: 'English',
      shift: 'Day',
      className: 'Twelve',
      group: 'Business Studies',
      section: 'D',
      guardianName: 'মোঃ ফারুক আহমেদ',
      guardianPhone: '018XX-XXXXXX',
      attendanceRate: '৯০%',
      status: 'Regular',
    },
  ];

  hasActiveFilter = computed(() => {
    const c = this.appliedCriteria();
    return Boolean(
      c.version || c.session || c.shift || c.className || c.group || c.section || c.query.trim()
    );
  });

  filteredStudents = computed(() => {
    const c = this.appliedCriteria();
    const q = c.query.trim().toLowerCase();
    const order = this.rollSort();

    const list = this.students.filter((st) => {
      if (c.version && st.version !== c.version) return false;
      if (c.session && st.session !== c.session) return false;
      if (c.shift && st.shift !== c.shift) return false;
      if (c.className && st.className !== c.className) return false;
      if (c.group && st.group !== c.group) return false;
      if (c.section && st.section !== c.section) return false;

      if (q) {
        const matchesText =
          st.name.toLowerCase().includes(q) ||
          st.roll.toLowerCase().includes(q) ||
          st.studentId.toLowerCase().includes(q) ||
          st.className.toLowerCase().includes(q) ||
          st.section.toLowerCase().includes(q) ||
          st.guardianName.toLowerCase().includes(q);
        if (!matchesText) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      const numA = Number(a.roll) || 0;
      const numB = Number(b.roll) || 0;
      return order === 'asc' ? numA - numB : numB - numA;
    });
  });

  onSearch(): void {
    this.appliedCriteria.set({
      version: this.selectedVersion(),
      session: this.selectedSession(),
      shift: this.selectedShift(),
      className: this.selectedClass(),
      group: this.selectedGroup(),
      section: this.selectedSection(),
      query: this.searchInput(),
    });
  }

  toggleRollSort(): void {
    this.rollSort.update((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  }

  clearFilters(): void {
    this.selectedVersion.set('');
    this.selectedSession.set('');
    this.selectedShift.set('');
    this.selectedClass.set('');
    this.selectedGroup.set('');
    this.selectedSection.set('');
    this.searchInput.set('');
    this.rollSort.set('asc');
    this.appliedCriteria.set({
      version: '',
      session: '',
      shift: '',
      className: '',
      group: '',
      section: '',
      query: '',
    });
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    if (img && img.src !== this.defaultAvatar) {
      img.src = this.defaultAvatar;
    }
  }

  openStudentModal(student: StudentRecord): void {
    this.selectedStudent.set(student);
  }

  closeStudentModal(): void {
    this.selectedStudent.set(null);
  }
}