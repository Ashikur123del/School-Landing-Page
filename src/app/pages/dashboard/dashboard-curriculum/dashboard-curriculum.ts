import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PagesService } from '../../../services/pages/pages.service';
import { CURRICULUM_DEFAULT, CurriculumContent } from '../../../services/pages/pages.model';

@Component({
  selector: 'app-dashboard-curriculum',
  imports: [FormsModule],
  templateUrl: './dashboard-curriculum.html',
})
export class DashboardCurriculum implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  form: CurriculumContent = clone(CURRICULUM_DEFAULT);
  loading = signal(false);
  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  stageOptions = [
    { value: 'primary-junior', label: 'প্রাথমিক ও জুনিয়র' },
    { value: 'secondary', label: 'মাধ্যমিক (SSC)' },
    { value: 'higher-secondary', label: 'উচ্চ মাধ্যমিক (HSC)' },
  ];

  badgeClasses = [
    'bg-blue-50 text-blue-700 border-blue-200',
    'bg-emerald-50 text-emerald-700 border-emerald-200',
    'bg-indigo-50 text-indigo-700 border-indigo-200',
  ];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.pagesService.getCurriculum().subscribe({
      next: (data) => {
        this.form = this.merge(data);
        this.loading.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Backend থেকে ডেটা লোড হয়নি। ডিফল্ট ডেটা দেখানো হচ্ছে।');
        this.cdr.detectChanges();
      },
    });
  }

  save(): void {
    if (this.saving()) return;
    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.pagesService.updateCurriculum(this.form).subscribe({
      next: (data) => {
        if (data) this.form = this.merge(data);
        this.saving.set(false);
        this.successMessage.set('সফলভাবে সংরক্ষণ হয়েছে।');
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving.set(false);
        this.errorMessage.set('সংরক্ষণ ব্যর্থ হয়েছে। Backend server চালু আছে কিনা দেখুন।');
        this.cdr.detectChanges();
      },
    });
  }

  addStat(): void {
    this.form.stats.push({
      value: '',
      label: '',
      bgClass: 'bg-blue-50/70',
      textClass: 'text-blue-700',
    });
  }

  removeStat(index: number): void {
    if (this.form.stats.length > 1) this.form.stats.splice(index, 1);
  }

  addProgram(): void {
    const index = this.form.programs.length;
    this.form.programs.push({
      id: `program-${Date.now()}-${index}`,
      stage: 'primary-junior',
      stageLabel: '',
      title: '',
      classes: '',
      summary: '',
      coreSubjects: [],
      streams: [],
      badgeClass: this.badgeClasses[index % this.badgeClasses.length],
    });
  }

  removeProgram(index: number): void {
    this.form.programs.splice(index, 1);
  }

  addGuideline(): void {
    this.form.assessmentGuidelines.push('');
  }

  removeGuideline(index: number): void {
    this.form.assessmentGuidelines.splice(index, 1);
  }

  joinLines(lines: string[] | undefined): string {
    return (lines ?? []).join('\n');
  }

  splitLines(value: string): string[] {
    return value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  private merge(data: Partial<CurriculumContent> | null | undefined): CurriculumContent {
    const base = clone(CURRICULUM_DEFAULT);
    if (!data) return base;

    return {
      bannerImage: data.bannerImage || base.bannerImage,
      stats:
        Array.isArray(data.stats) && data.stats.length
          ? data.stats.map((stat, i) => ({
              ...base.stats[i % base.stats.length],
              ...stat,
            }))
          : base.stats,
      programs:
        Array.isArray(data.programs) && data.programs.length
          ? data.programs.map((program, i) => ({
              ...base.programs[i % base.programs.length],
              ...program,
              coreSubjects: program.coreSubjects ?? [],
              streams: program.streams ?? [],
            }))
          : base.programs,
      assessmentGuidelines: Array.isArray(data.assessmentGuidelines)
        ? data.assessmentGuidelines
        : base.assessmentGuidelines,
    };
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
