import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type DepartmentFilter = 'all' | 'school' | 'college' | 'admin';

export interface JobOpening {
  id: string;
  title: string;
  department: Exclude<DepartmentFilter, 'all'>;
  departmentLabel: string;
  jobType: 'Full-Time' | 'Part-Time';
  vacancies: number;
  deadline: string;
  qualification: string;
  salaryRange: string;
  summary: string;
  requirements: string[];
}

export interface ApplicationFormState {
  fullName: string;
  phone: string;
  email: string;
  qualification: string;
  experience: string;
  notes: string;
}

@Component({
  selector: 'app-career',
  imports: [RouterLink],
  templateUrl: './career.html',
  styleUrl: './career.css',
})
export class Career {
  bannerImage =
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80';

  selectedDepartment = signal<DepartmentFilter>('all');
  searchQuery = signal<string>('');
  selectedJob = signal<JobOpening | null>(null);
  applicationJob = signal<JobOpening | null>(null);
  submittedMessage = signal<string>('');

  formState = signal<ApplicationFormState>({
    fullName: '',
    phone: '',
    email: '',
    qualification: '',
    experience: '',
    notes: '',
  });

  departmentFilters: { key: DepartmentFilter; label: string }[] = [
    { key: 'all', label: 'সকল পদ' },
    { key: 'school', label: 'স্কুল শাখা' },
    { key: 'college', label: 'কলেজ শাখা' },
    { key: 'admin', label: 'প্রশাসনিক ও আইটি' },
  ];

  openings: JobOpening[] = [
    {
      id: 'job-1',
      title: 'সহকারী শিক্ষক (গণিত ও বিজ্ঞান)',
      department: 'school',
      departmentLabel: 'স্কুল শাখা (৬ষ্ঠ – ১০ম)',
      jobType: 'Full-Time',
      vacancies: 2,
      deadline: '১০ জানুয়ারি ২০২৭',
      qualification: 'সংশ্লিষ্ট বিষয়ে স্নাতক (সম্মান) / স্নাতকোত্তর ও বি.এড অগ্রাধিকার',
      salaryRange: 'প্রতিষ্ঠান নির্ধারিত স্কেল',
      summary: 'মাধ্যমিক পর্যায়ে গণিত ও বিজ্ঞান বিষয়ে পাঠদান, ল্যাব তদারকি এবং মূল্যায়ন কার্যক্রম পরিচালনা।',
      requirements: [
        'বাংলা ও ইংরেজি উভয় মাধ্যমে পাঠদানের সক্ষমতা',
        'ডিজিটাল ক্লাসরুম ও মাল্টিমিডিয়া কনটেন্ট ব্যবহারের অভিজ্ঞতা',
        'শিক্ষার্থীদের নিয়মিত অ্যাসেসমেন্ট ও অভিভাবক সমন্বয়',
      ],
    },
    {
      id: 'job-2',
      title: 'প্রভাষক (ইংরেজি)',
      department: 'college',
      departmentLabel: 'কলেজ শাখা (একাদশ – দ্বাদশ)',
      jobType: 'Full-Time',
      vacancies: 1,
      deadline: '১৫ জানুয়ারি ২০২৭',
      qualification: 'ইংরেজিতে স্নাতক (সম্মান) ও স্নাতকোত্তর (NTRCA নিবন্ধন অগ্রাধিকার)',
      salaryRange: 'প্রতিষ্ঠান নির্ধারিত স্কেল',
      summary: 'উচ্চ মাধ্যমিক শ্রেণিতে ইংরেজি ১ম ও ২য় পত্র পাঠদান, স্পোকেন/রাইটিং ওয়ার্কশপ ও বোর্ড প্রস্তুতি।',
      requirements: [
        'কমপক্ষে ২ বছরের পাঠদানের অভিজ্ঞতা',
        'উচ্চারণ, গ্রামার ও একাডেমিক রাইটিংয়ে দক্ষতা',
        'পরীক্ষার প্রশ্নপত্র প্রণয়ন ও উত্তরপত্র মূল্যায়নের অভিজ্ঞতা',
      ],
    },
    {
      id: 'job-3',
      title: 'প্রভাষক (আইসিটি)',
      department: 'college',
      departmentLabel: 'কলেজ শাখা',
      jobType: 'Full-Time',
      vacancies: 1,
      deadline: '১৮ জানুয়ারি ২০২৭',
      qualification: 'CSE / ICT / পদার্থবিজ্ঞান বা সংশ্লিষ্ট বিষয়ে স্নাতক/স্নাতকোত্তর',
      salaryRange: 'আলোচনা সাপেক্ষে',
      summary: 'আইসিটি ক্লাস পরিচালনা, কম্পিউটার ল্যাব রক্ষণাবেক্ষণ এবং ডিজিটাল একাডেমিক কার্যক্রমে সহায়তা।',
      requirements: [
        'নেটওয়ার্কিং, অফিস স্যুট ও ল্যাব ম্যানেজমেন্টে বাস্তব অভিজ্ঞতা',
        'শিক্ষার্থীদের প্র্যাকটিক্যাল সেশন তদারকির দক্ষতা',
      ],
    },
    {
      id: 'job-4',
      title: 'অফিস সহকারী ও অ্যাকাউন্টস অপারেটর',
      department: 'admin',
      departmentLabel: 'প্রশাসনিক ও হিসাব শাখা',
      jobType: 'Full-Time',
      vacancies: 2,
      deadline: '২০ জানুয়ারি ২০২৭',
      qualification: 'বাণিজ্য বিভাগে স্নাতক বা সমমান',
      salaryRange: 'প্রতিষ্ঠান নির্ধারিত স্কেল',
      summary: 'শিক্ষার্থী ফি সংগ্রহ, ভাউচার এন্ট্রি, ইআইআইএন/ডাটা এন্ট্রি এবং অফিস নথি সংরক্ষণ।',
      requirements: [
        'MS Excel ও অ্যাকাউন্টিং সফটওয়্যারে দক্ষতা',
        'বাংলা ও ইংরেজি টাইপিংয়ে গতি',
        'নির্ভুল রেকর্ডকিপিং ও গোপনীয়তা বজায় রাখার মানসিকতা',
      ],
    },
  ];

  totalVacancies = computed(() =>
    this.openings.reduce((sum, job) => sum + job.vacancies, 0)
  );

  filteredOpenings = computed(() => {
    const dept = this.selectedDepartment();
    const q = this.searchQuery().trim().toLowerCase();

    return this.openings.filter((job) => {
      const matchesDept = dept === 'all' || job.department === dept;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.departmentLabel.toLowerCase().includes(q) ||
        job.qualification.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  });

  selectDepartment(dept: DepartmentFilter): void {
    this.selectedDepartment.set(dept);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  clearFilters(): void {
    this.selectedDepartment.set('all');
    this.searchQuery.set('');
  }

  openDetails(job: JobOpening): void {
    this.selectedJob.set(job);
  }

  closeDetails(): void {
    this.selectedJob.set(null);
  }

  openApplyModal(job: JobOpening): void {
    this.selectedJob.set(null);
    this.submittedMessage.set('');
    this.applicationJob.set(job);
  }

  closeApplyModal(): void {
    this.applicationJob.set(null);
  }

  updateField(field: keyof ApplicationFormState, value: string): void {
    this.formState.update((prev) => ({ ...prev, [field]: value }));
  }

  submitApplication(event: Event): void {
    event.preventDefault();
    const job = this.applicationJob();
    const state = this.formState();

    if (!job || !state.fullName.trim() || !state.phone.trim()) {
      return;
    }

    this.submittedMessage.set(
      `${state.fullName.trim()} — "${job.title}" পদের জন্য আপনার প্রাথমিক আবেদন গ্রহণ করা হয়েছে।`
    );

    this.formState.set({
      fullName: '',
      phone: '',
      email: '',
      qualification: '',
      experience: '',
      notes: '',
    });
  }
}