import { Component, ChangeDetectorRef, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { CareerService } from '../../services/career/career.service';
import { CAREER_DEFAULT, JobOpening } from '../../services/career/career.model';

export type DepartmentFilter = 'all' | 'school' | 'college' | 'admin';
export type { JobOpening };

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
export class Career implements OnInit {
  private careerService = inject(CareerService);
  private cdr = inject(ChangeDetectorRef);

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

  openings = signal<JobOpening[]>(CAREER_DEFAULT);

  ngOnInit(): void {
    this.careerService
      .getJobs()
      .pipe(catchError(() => of(null)))
      .subscribe((list) => {
        if (list && list.length) {
          this.openings.set(list);
        }
        this.cdr.detectChanges();
      });
  }

  totalVacancies = computed(() =>
    this.openings().reduce((sum, job) => sum + Number(job.vacancies || 0), 0)
  );

  filteredOpenings = computed(() => {
    const dept = this.selectedDepartment();
    const q = this.searchQuery().trim().toLowerCase();

    return this.openings().filter((job) => {
      const matchesDept = dept === 'all' || job.department === dept;
      const matchesQuery =
        !q ||
        (job.title ?? '').toLowerCase().includes(q) ||
        (job.departmentLabel ?? '').toLowerCase().includes(q) ||
        (job.qualification ?? '').toLowerCase().includes(q);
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
      `${state.fullName.trim()} — "${job.title}" পদের জন্য আপনার প্রাথমিক আবেদন গ্রহণ করা হয়েছে।`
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
