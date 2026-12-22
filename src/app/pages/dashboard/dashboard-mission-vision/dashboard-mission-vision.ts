import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PagesService } from '../../../services/pages/pages.service';
import { MISSION_VISION_DEFAULT, MissionVisionContent } from '../../../services/pages/pages.model';

@Component({
  selector: 'app-dashboard-mission-vision',
  imports: [FormsModule],
  templateUrl: './dashboard-mission-vision.html',
})
export class DashboardMissionVision implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  form: MissionVisionContent = clone(MISSION_VISION_DEFAULT);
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

    this.pagesService.getMissionVision().subscribe({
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

    this.pagesService.updateMissionVision(this.form).subscribe({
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

  addMissionPoint(): void {
    this.form.mission.points.push('');
  }

  removeMissionPoint(index: number): void {
    this.form.mission.points.splice(index, 1);
  }

  addVisionPoint(): void {
    this.form.vision.points.push('');
  }

  removeVisionPoint(index: number): void {
    this.form.vision.points.splice(index, 1);
  }

  addValue(): void {
    const colors = MISSION_VISION_DEFAULT.values.map((v) => v.color);
    this.form.values.push({
      title: '',
      description: '',
      color: colors[this.form.values.length % colors.length],
    });
  }

  removeValue(index: number): void {
    this.form.values.splice(index, 1);
  }

  addGoal(): void {
    this.form.goals.push({ no: '', title: '', description: '' });
  }

  removeGoal(index: number): void {
    this.form.goals.splice(index, 1);
  }

  private merge(data: Partial<MissionVisionContent> | null | undefined): MissionVisionContent {
    const base = clone(MISSION_VISION_DEFAULT);
    if (!data) return base;

    return {
      bannerImage: data.bannerImage || base.bannerImage,
      mission: {
        ...base.mission,
        ...(data.mission ?? {}),
        points: data.mission?.points ?? base.mission.points,
      },
      vision: {
        ...base.vision,
        ...(data.vision ?? {}),
        points: data.vision?.points ?? base.vision.points,
      },
      values:
        Array.isArray(data.values) && data.values.length
          ? data.values.map((value, i) => ({
              ...base.values[i % base.values.length],
              ...value,
            }))
          : base.values,
      goals:
        Array.isArray(data.goals) && data.goals.length
          ? data.goals.map((goal) => ({ ...goal }))
          : base.goals,
    };
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
