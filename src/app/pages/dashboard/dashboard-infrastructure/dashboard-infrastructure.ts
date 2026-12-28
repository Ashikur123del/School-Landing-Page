import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { INFRASTRUCTURE_DEFAULT, InfrastructureContent } from '../../../services/pages/pages.model';

const STORAGE_KEY = 'infrastructure-dummy-data-en';

const BASE = INFRASTRUCTURE_DEFAULT;
const facility = (i: number, title: string, tag: string, description: string) => ({
  ...BASE.facilities[i % BASE.facilities.length],
  title,
  tag,
  description,
});
const stat = (i: number, value: string, label: string) => ({ ...BASE.stats[i % BASE.stats.length], value, label });

const DUMMY_DATA: InfrastructureContent = {
  bannerImage: BASE.bannerImage,
  stats: [stat(0, '4', 'Buildings'), stat(1, '32', 'Classrooms'), stat(2, '3', 'Science Labs')],
  facilities: [
    facility(0, 'Computer Lab', 'Technology', 'Modern computers with internet access for practical classes.'),
    facility(1, 'Library', 'Learning', 'A quiet reading room with textbooks, references and magazines.'),
    facility(2, 'Science Laboratory', 'Practical', 'Separate equipment for physics, chemistry and biology.'),
  ],
  safetyPoints: ['CCTV monitoring across the campus', 'Safe drinking water', 'Fire extinguishers in every building'],
};

@Component({
  selector: 'app-dashboard-infrastructure',
  imports: [FormsModule],
  templateUrl: './dashboard-infrastructure.html',
})
export class DashboardInfrastructure implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  form: InfrastructureContent = clone(DUMMY_DATA);
  processing = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  activeSection = signal('banner');

  readonly inputCls =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20';

  readonly sections = [
    { id: 'banner', icon: '🖼️', label: 'Banner' },
    { id: 'stats', icon: '📊', label: 'Statistics' },
    { id: 'facilities', icon: '🏫', label: 'Facilities' },
    { id: 'safety', icon: '🛡️', label: 'Safety' },
  ];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.clearMessages();
    // Later: GET from the API here
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      this.form = saved ? (JSON.parse(saved) as InfrastructureContent) : clone(DUMMY_DATA);
    } catch {
      this.form = clone(DUMMY_DATA);
    }
  }

  save(): void {
    if (this.processing()) return;
    this.clearMessages();
    // Later: POST this.form to the database here
    console.log('Infrastructure payload:', this.form);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.form));
      this.successMessage.set('Saved (demo, in this browser only).');
    } catch {
      this.errorMessage.set('Browser storage is full. Use a smaller image.');
    }
  }

  addStat(): void {
    this.form.stats.push({ value: '', label: '', bgClass: 'bg-blue-50/70', textClass: 'text-blue-700' });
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

  imageText(value: string): string {
    if (!value) return 'Choose an image from your PC';
    return value.startsWith('data:') ? 'Image selected from PC' : value;
  }

  // index -1 is the banner, others are facility positions
  setImage(index: number, value: string): void {
    if (index < 0) this.form.bannerImage = value;
    else this.form.facilities[index].image = value;
  }

  pasteUrl(index: number): void {
    const url = window.prompt('Enter the image link (URL)')?.trim();
    if (url) this.setImage(index, url);
  }

  onFileSelected(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) void this.useFile(file, index);
  }

  onDrop(event: DragEvent, index: number): void {
    event.preventDefault();
    const file = event.dataTransfer?.files?.[0];
    if (file) void this.useFile(file, index);
  }

  private clearMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  private async useFile(file: File, index: number): Promise<void> {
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
      canvas.width = Math.min(bitmap.width, index < 0 ? 1600 : 800);
      canvas.height = Math.round((bitmap.height * canvas.width) / bitmap.width);
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      this.setImage(index, canvas.toDataURL('image/jpeg', 0.75));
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