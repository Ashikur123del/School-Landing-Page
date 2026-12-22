import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PagesService } from '../../../services/pages/pages.service';
import { INFRASTRUCTURE_DEFAULT, InfrastructureContent } from '../../../services/pages/pages.model';

@Component({
  selector: 'app-dashboard-infrastructure',
  imports: [FormsModule],
  templateUrl: './dashboard-infrastructure.html',
})
export class DashboardInfrastructure implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  form: InfrastructureContent = clone(INFRASTRUCTURE_DEFAULT);
  loading = signal(false);
  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.pagesService.getInfrastructure().subscribe({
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

    this.pagesService.updateInfrastructure(this.form).subscribe({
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
    const bgClass = 'bg-blue-50/70';
    const textClass = 'text-blue-700';
    this.form.stats.push({ value: '', label: '', bgClass, textClass });
  }

  removeStat(index: number): void {
    if (this.form.stats.length > 1) this.form.stats.splice(index, 1);
  }

  addFacility(): void {
    this.form.facilities.push({
      title: '',
      tag: '',
      description: '',
      image: '',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    });
  }

  removeFacility(index: number): void {
    this.form.facilities.splice(index, 1);
  }

  addSafetyPoint(): void {
    this.form.safetyPoints.push('');
  }

  removeSafetyPoint(index: number): void {
    this.form.safetyPoints.splice(index, 1);
  }

  private merge(data: Partial<InfrastructureContent> | null | undefined): InfrastructureContent {
    const base = clone(INFRASTRUCTURE_DEFAULT);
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
      facilities:
        Array.isArray(data.facilities) && data.facilities.length
          ? data.facilities.map((item, i) => ({
              ...base.facilities[i % base.facilities.length],
              ...item,
            }))
          : base.facilities,
      safetyPoints: Array.isArray(data.safetyPoints)
        ? data.safetyPoints
        : base.safetyPoints,
    };
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
