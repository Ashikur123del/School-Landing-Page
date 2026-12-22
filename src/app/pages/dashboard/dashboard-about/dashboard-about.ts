import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PagesService } from '../../../services/pages/pages.service';
import { ABOUT_DEFAULT, AboutContent, AboutStat } from '../../../services/pages/pages.model';

@Component({
  selector: 'app-dashboard-about',
  imports: [FormsModule],
  templateUrl: './dashboard-about.html',
})
export class DashboardAbout implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  form: AboutContent = clone(ABOUT_DEFAULT);
  loading = signal(false);
  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  statTypes: AboutStat['type'][] = ['students', 'teachers', 'eiin', 'smart'];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.pagesService.getAbout().subscribe({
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

    this.pagesService.updateAbout(this.form).subscribe({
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
      type: 'students',
      color: 'bg-blue-100 text-blue-700',
      border: 'border-t-blue-600',
    });
  }

  removeStat(index: number): void {
    if (this.form.stats.length > 1) this.form.stats.splice(index, 1);
  }

  addHighlight(): void {
    this.form.highlights.push('');
  }

  removeHighlight(index: number): void {
    this.form.highlights.splice(index, 1);
  }

  private merge(data: Partial<AboutContent> | null | undefined): AboutContent {
    const base = clone(ABOUT_DEFAULT);
    if (!data) return base;

    const stats =
      Array.isArray(data.stats) && data.stats.length
        ? data.stats.map((stat, i) => ({
            ...base.stats[i % base.stats.length],
            ...stat,
          }))
        : base.stats;

    return {
      bannerImage: data.bannerImage || base.bannerImage,
      stats,
      highlights: Array.isArray(data.highlights) ? data.highlights : base.highlights,
      principal: { ...base.principal, ...(data.principal ?? {}) },
      mission: { ...base.mission, ...(data.mission ?? {}) },
      vision: { ...base.vision, ...(data.vision ?? {}) },
    };
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
