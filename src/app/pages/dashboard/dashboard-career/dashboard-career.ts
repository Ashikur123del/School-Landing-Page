import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CareerService } from '../../../services/career/career.service';
import {
  CAREER_DEPARTMENTS,
  CAREER_JOB_TYPES,
  CareerJobType,
  JobOpening,
  careerDepartmentLabel,
  emptyJobOpening,
} from '../../../services/career/career.model';

@Component({
  selector: 'app-dashboard-career',
  imports: [FormsModule],
  templateUrl: './dashboard-career.html',
})
export class DashboardCareer implements OnInit {
  private careerService = inject(CareerService);
  private cdr = inject(ChangeDetectorRef);

  form: JobOpening = emptyJobOpening();
  jobs = signal<JobOpening[]>([]);
  editingId = signal<string | null>(null);
  loading = signal(false);
  saving = signal(false);
  deletingId = signal<string | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  departments = CAREER_DEPARTMENTS;
  jobTypes = CAREER_JOB_TYPES;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.careerService.getJobs().subscribe({
      next: (list) => {
        this.jobs.set(list);
        this.loading.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Could not load career jobs from the backend. Please check that the backend server is running.');
        this.cdr.detectChanges();
      },
    });
  }

  addRequirement(): void {
    this.form.requirements.push('');
  }

  removeRequirement(index: number): void {
    this.form.requirements.splice(index, 1);
  }

  save(): void {
    if (this.saving()) return;

    const title = (this.form.title ?? '').trim();
    if (!title) {
      this.errorMessage.set('Please enter the job title.');
      this.successMessage.set('');
      return;
    }

    const payload: JobOpening = {
      id: this.editingId() ?? '',
      title,
      department: this.form.department,
      departmentLabel: (this.form.departmentLabel ?? '').trim() || careerDepartmentLabel(this.form.department),
      jobType: (this.form.jobType === 'Part-Time' ? 'Part-Time' : 'Full-Time') as CareerJobType,
      vacancies: Number(this.form.vacancies) || 1,
      deadline: (this.form.deadline ?? '').trim(),
      qualification: (this.form.qualification ?? '').trim(),
      salaryRange: (this.form.salaryRange ?? '').trim(),
      summary: (this.form.summary ?? '').trim(),
      requirements: this.form.requirements.map((r) => r.trim()).filter(Boolean),
    };

    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const id = this.editingId();
    const request = id
      ? this.careerService.updateJob(id, payload)
      : this.careerService.createJob(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.successMessage.set(id ? 'Job updated.' : 'Job added.');
        this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving.set(false);
        this.errorMessage.set('Could not save. Please check that the backend server is running.');
        this.cdr.detectChanges();
      },
    });
  }

  edit(item: JobOpening): void {
    this.editingId.set(item.id);
    this.form = {
      id: item.id,
      title: item.title ?? '',
      department: item.department ?? 'school',
      departmentLabel: item.departmentLabel ?? '',
      jobType: item.jobType === 'Part-Time' ? 'Part-Time' : 'Full-Time',
      vacancies: Number(item.vacancies) || 1,
      deadline: item.deadline ?? '',
      qualification: item.qualification ?? '',
      salaryRange: item.salaryRange ?? '',
      summary: item.summary ?? '',
      requirements: Array.isArray(item.requirements) ? [...item.requirements] : [],
    };
    this.errorMessage.set('');
    this.successMessage.set('');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  cancelEdit(): void {
    this.resetForm();
    this.errorMessage.set('');
  }

  remove(item: JobOpening): void {
    if (this.deletingId()) return;
    if (typeof window !== 'undefined' && !window.confirm(`Delete the job "${item.title}"?`)) {
      return;
    }

    this.deletingId.set(item.id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.careerService.deleteJob(item.id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set('Job deleted.');
        if (this.editingId() === item.id) this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: () => {
        this.deletingId.set(null);
        this.errorMessage.set('Could not delete. Please check that the backend server is running.');
        this.cdr.detectChanges();
      },
    });
  }

  private resetForm(): void {
    this.form = emptyJobOpening();
    this.editingId.set(null);
  }
}
