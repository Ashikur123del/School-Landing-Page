import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MISSION_VISION_DEFAULT, MissionVisionContent } from '../../../services/pages/pages.model';

const STORAGE_KEY = 'mission-vision-dummy-data';
type PanelKey = 'mission' | 'vision';

@Component({
  selector: 'app-dashboard-mission-vision',
  imports: [FormsModule],
  templateUrl: './dashboard-mission-vision.html',
})
export class DashboardMissionVision implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  form: MissionVisionContent = clone(MISSION_VISION_DEFAULT);
  processing = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  activeSection = signal('banner');

  readonly inputCls =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20';

  readonly sections = [
    { id: 'banner', icon: '🖼️', label: 'ব্যানার' },
    { id: 'mission', icon: '🎯', label: 'লক্ষ্য' },
    { id: 'vision', icon: '🔭', label: 'রূপকল্প' },
    { id: 'values', icon: '💎', label: 'মূল্যবোধ' },
    { id: 'goals', icon: '🚩', label: 'উদ্দেশ্য' },
  ];

  readonly panels: { key: PanelKey; heading: string }[] = [
    { key: 'mission', heading: 'Mission (লক্ষ্য)' },
    { key: 'vision', heading: 'Vision (রূপকল্প)' },
  ];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.clearMessages();
    // পরে এখানে API থেকে GET করবেন
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      this.form = saved ? (JSON.parse(saved) as MissionVisionContent) : clone(MISSION_VISION_DEFAULT);
    } catch {
      this.form = clone(MISSION_VISION_DEFAULT);
    }
  }

  save(): void {
    if (this.processing()) return;
    this.clearMessages();
    // পরে এখানে this.form ডাটাবেসে POST করবেন
    console.log('Mission & Vision payload:', this.form);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.form));
      this.successMessage.set('সংরক্ষণ হয়েছে (ডেমো, শুধু এই ব্রাউজারে)।');
    } catch {
      this.errorMessage.set('ব্রাউজারে জায়গা নেই। ছোট ছবি দিন।');
    }
  }

  addPoint(key: PanelKey): void {
    this.form[key].points.push('');
  }

  removePoint(key: PanelKey, index: number): void {
    this.form[key].points.splice(index, 1);
  }

  addValue(): void {
    const colors = MISSION_VISION_DEFAULT.values.map((v) => v.color);
    this.form.values.push({ title: '', description: '', color: colors[this.form.values.length % colors.length] });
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

  imageText(): string {
    const value = this.form.bannerImage;
    if (!value) return 'PC থেকে ছবি বাছাই করতে ক্লিক করুন';
    return value.startsWith('data:') ? 'PC থেকে বাছাই করা ছবি' : value;
  }

  pasteUrl(): void {
    const url = window.prompt('ছবির লিংক (URL) দিন')?.trim();
    if (url) this.form.bannerImage = url;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) void this.useFile(file);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files?.[0];
    if (file) void this.useFile(file);
  }

  private clearMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  private async useFile(file: File): Promise<void> {
    if (this.processing()) return;
    this.clearMessages();
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      this.errorMessage.set('JPG, PNG বা WEBP ছবি দিন (সর্বোচ্চ ১০ MB)।');
      return;
    }

    this.processing.set(true);
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(bitmap.width, 1600);
      canvas.height = Math.round((bitmap.height * canvas.width) / bitmap.width);
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      this.form.bannerImage = canvas.toDataURL('image/jpeg', 0.75);
      this.successMessage.set('ছবি যোগ হয়েছে। স্থায়ী করতে “সংরক্ষণ করুন” চাপুন।');
    } catch {
      this.errorMessage.set('ছবিটি পড়া যায়নি। অন্য একটি ছবি দিন।');
    } finally {
      this.processing.set(false);
      this.cdr.detectChanges();
    }
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}