import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MISSION_VISION_DEFAULT, MissionVisionContent } from '../../../services/pages/pages.model';

const STORAGE_KEY = 'mission-vision-dummy-data-en';

const COLORS = MISSION_VISION_DEFAULT.values.map((v) => v.color);

const DUMMY_DATA: MissionVisionContent = {
  bannerImage: MISSION_VISION_DEFAULT.bannerImage,
  mission: {
    title: 'Our Mission',
    subtitle: 'Quality education for every student',
    description: 'To provide modern, inclusive education that builds knowledge and character.',
    points: ['Student-centred teaching', 'Use of digital technology', 'Moral and social values'],
  },
  vision: {
    title: 'Our Vision',
    subtitle: 'Preparing tomorrow’s leaders',
    description: 'To build a skilled, honest and compassionate generation.',
    points: ['Creative thinking', 'Leadership skills', 'Responsible citizenship'],
  },
  values: [
    { title: 'Integrity', description: 'Being honest in words and actions.', color: COLORS[0] },
    { title: 'Discipline', description: 'Respecting time and rules.', color: COLORS[1 % COLORS.length] },
    { title: 'Respect', description: 'Treating everyone with dignity.', color: COLORS[2 % COLORS.length] },
  ],
  goals: [
    { no: '01', title: 'Academic Excellence', description: 'Improve results in every class.' },
    { no: '02', title: 'Skill Development', description: 'Offer practical and co-curricular training.' },
  ],
};
type PanelKey = 'mission' | 'vision';

@Component({
  selector: 'app-dashboard-mission-vision',
  imports: [FormsModule],
  templateUrl: './dashboard-mission-vision.html',
})
export class DashboardMissionVision implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  form: MissionVisionContent = clone(DUMMY_DATA);
  processing = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  activeSection = signal('banner');

  readonly inputCls =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20';

  readonly sections = [
    { id: 'banner', icon: '🖼️', label: 'Banner' },
    { id: 'mission', icon: '🎯', label: 'Mission' },
    { id: 'vision', icon: '🔭', label: 'Vision' },
    { id: 'values', icon: '💎', label: 'Values' },
    { id: 'goals', icon: '🚩', label: 'Goals' },
  ];

  readonly panels: { key: PanelKey; heading: string }[] = [
    { key: 'mission', heading: 'Mission' },
    { key: 'vision', heading: 'Vision' },
  ];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.clearMessages();
    // Later: GET from the API here
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      this.form = saved ? (JSON.parse(saved) as MissionVisionContent) : clone(DUMMY_DATA);
    } catch {
      this.form = clone(DUMMY_DATA);
    }
  }

  save(): void {
    if (this.processing()) return;
    this.clearMessages();
    // Later: POST this.form to the database here
    console.log('Mission & Vision payload:', this.form);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.form));
      this.successMessage.set('Saved (demo, in this browser only).');
    } catch {
      this.errorMessage.set('Browser storage is full. Use a smaller image.');
    }
  }

  addPoint(key: PanelKey): void {
    this.form[key].points.push('');
  }

  removePoint(key: PanelKey, index: number): void {
    this.form[key].points.splice(index, 1);
  }

  addValue(): void {
    this.form.values.push({ title: '', description: '', color: COLORS[this.form.values.length % COLORS.length] });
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
    if (!value) return 'Click to choose an image from your PC';
    return value.startsWith('data:') ? 'Image selected from PC' : value;
  }

  pasteUrl(): void {
    const url = window.prompt('Enter the image link (URL)')?.trim();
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
      this.errorMessage.set('Please choose a JPG, PNG or WEBP image (max 10 MB).');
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
      this.successMessage.set('Image added. Press “Save” to keep it.');
    } catch {
      this.errorMessage.set('Could not read the image. Please try another one.');
    } finally {
      this.processing.set(false);
      this.cdr.detectChanges();
    }
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}