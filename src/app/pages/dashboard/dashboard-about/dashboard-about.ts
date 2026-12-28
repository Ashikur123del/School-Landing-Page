import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AboutContent, AboutStat } from '../../../services/pages/pages.model';

type ImageKey = 'banner' | 'principal';

// maxWidth: px, maxChars: base64 length limit
const IMAGE_RULES = {
  banner: { maxWidth: 1600, maxChars: 500_000 },
  principal: { maxWidth: 600, maxChars: 150_000 },
};

const STORAGE_KEY = 'about-dummy-data-en';

const card = { color: 'bg-blue-100 text-blue-700', border: 'border-t-blue-600' };

const DUMMY_DATA: AboutContent = {
  bannerImage: 'https://placehold.co/1600x530?text=School+Banner',
  stats: [
    { value: '1200+', label: 'Students', type: 'students', ...card },
    { value: '45', label: 'Teachers', type: 'teachers', ...card },
    { value: '123456', label: 'EIIN Number', type: 'eiin', ...card },
    { value: '10', label: 'Smart Classrooms', type: 'smart', ...card },
  ],
  highlights: ['Experienced teaching staff', 'Digital classrooms', 'Well-stocked library'],
  principal: {
    name: 'Md. Abdul Karim',
    designation: 'Headmaster',
    image: 'https://placehold.co/400x400?text=Photo',
    message: 'Welcome to our school. We are committed to helping every student become a capable and honest person.',
  },
  mission: { title: 'Our Mission', description: 'To ensure quality, modern education.' },
  vision: { title: 'Our Vision', description: 'To build a skilled and compassionate generation.' },
};

@Component({
  selector: 'app-dashboard-about',
  imports: [FormsModule],
  templateUrl: './dashboard-about.html',
})
export class DashboardAbout implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  form: AboutContent = clone(DUMMY_DATA);
  loading = signal(false);
  saving = signal(false);
  processing = signal<ImageKey | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  statTypes: AboutStat['type'][] = ['students', 'teachers', 'eiin', 'smart'];

  readonly inputCls =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20';

  readonly sections = [
    { id: 'banner', icon: '🖼️', label: 'Banner' },
    { id: 'stats', icon: '📊', label: 'Statistics' },
    { id: 'principal', icon: '👤', label: 'Headmaster' },
    { id: 'highlights', icon: '⭐', label: 'Highlights' },
    { id: 'mission', icon: '🎯', label: 'Mission & Vision' },
  ];
  activeSection = signal('banner');

  busy(): boolean {
    return this.loading() || this.saving() || this.processing() !== null;
  }

  imageText(value: string): string {
    if (!value) return 'Click to choose an image from your PC';
    return value.startsWith('data:') ? 'Image selected from PC' : value;
  }

  setImage(key: ImageKey, value: string): void {
    if (key === 'banner') this.form.bannerImage = value;
    else this.form.principal.image = value;
  }

  pasteUrl(key: ImageKey): void {
    const url = window.prompt('Enter the image link (URL)')?.trim();
    if (url) this.setImage(key, url);
  }

  onFileSelected(event: Event, key: ImageKey): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // allows picking the same file again
    if (file) void this.useFile(file, key);
  }

  onDrop(event: DragEvent, key: ImageKey): void {
    event.preventDefault();
    const file = event.dataTransfer?.files?.[0];
    if (file) void this.useFile(file, key);
  }

  private async useFile(file: File, key: ImageKey): Promise<void> {
    if (this.busy()) return;
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      this.errorMessage.set('Please choose a JPG, PNG or WEBP image (max 10 MB).');
      return;
    }

    this.processing.set(key);
    try {
      this.setImage(key, await compress(file, IMAGE_RULES[key]));
      this.successMessage.set('Image added. Press “Save” to keep it.');
    } catch {
      this.errorMessage.set('Could not read the image. Please try another one.');
    } finally {
      this.processing.set(null);
      this.cdr.detectChanges();
    }
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    // Later: GET from the API here
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      this.form = saved ? (JSON.parse(saved) as AboutContent) : clone(DUMMY_DATA);
    } catch {
      this.form = clone(DUMMY_DATA);
    }
  }

  save(): void {
    if (this.busy()) return;
    this.errorMessage.set('');
    this.successMessage.set('');

    // Later: POST this.form to the database here
    console.log('About payload:', this.form);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.form));
      this.successMessage.set('Saved (demo, in this browser only).');
    } catch {
      this.errorMessage.set('Browser storage is full. Use a smaller image.');
    }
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
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

// Shrinks the image and returns base64 (JPEG)
async function compress(file: File, rule: { maxWidth: number; maxChars: number }): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  let width = Math.min(bitmap.width, rule.maxWidth);
  let quality = 0.85;
  let result = '';

  do {
    canvas.width = Math.round(width);
    canvas.height = Math.round((bitmap.height * width) / bitmap.width);
    ctx.fillStyle = '#fff'; // keeps transparent PNGs from turning black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    result = canvas.toDataURL('image/jpeg', quality);
    width *= 0.85;
    quality = Math.max(0.6, quality - 0.07);
  } while (result.length > rule.maxChars && width > 200);

  bitmap.close();
  return result;
}