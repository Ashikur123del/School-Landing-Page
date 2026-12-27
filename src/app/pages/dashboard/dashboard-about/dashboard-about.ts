import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AboutContent, AboutStat } from '../../../services/pages/pages.model';

type ImageKey = 'banner' | 'principal';

// maxWidth: px, maxChars: base64 দৈর্ঘ্যের সীমা
const IMAGE_RULES = {
  banner: { maxWidth: 1600, maxChars: 500_000 },
  principal: { maxWidth: 600, maxChars: 150_000 },
};

const STORAGE_KEY = 'about-dummy-data';

const card = { color: 'bg-blue-100 text-blue-700', border: 'border-t-blue-600' };

const DUMMY_DATA: AboutContent = {
  bannerImage: 'https://placehold.co/1600x530?text=School+Banner',
  stats: [
    { value: '১২০০+', label: 'শিক্ষার্থী', type: 'students', ...card },
    { value: '৪৫', label: 'শিক্ষক', type: 'teachers', ...card },
    { value: '১২৩৪৫৬', label: 'EIIN নম্বর', type: 'eiin', ...card },
    { value: '১০', label: 'স্মার্ট ক্লাসরুম', type: 'smart', ...card },
  ],
  highlights: ['অভিজ্ঞ শিক্ষক মণ্ডলী', 'ডিজিটাল ক্লাসরুম', 'সমৃদ্ধ লাইব্রেরি'],
  principal: {
    name: 'মোঃ আব্দুল করিম',
    designation: 'প্রধান শিক্ষক',
    image: 'https://placehold.co/400x400?text=Photo',
    message: 'আমাদের বিদ্যালয়ে আপনাকে স্বাগতম। প্রতিটি শিক্ষার্থীকে যোগ্য ও সৎ মানুষ হিসেবে গড়ে তোলাই আমাদের অঙ্গীকার।',
  },
  mission: { title: 'আমাদের লক্ষ্য', description: 'মানসম্মত ও আধুনিক শিক্ষা নিশ্চিত করা।' },
  vision: { title: 'আমাদের রূপকল্প', description: 'দক্ষ ও মানবিক প্রজন্ম গড়ে তোলা।' },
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
    { id: 'banner', icon: '🖼️', label: 'ব্যানার' },
    { id: 'stats', icon: '📊', label: 'পরিসংখ্যান' },
    { id: 'principal', icon: '👤', label: 'প্রধান শিক্ষক' },
    { id: 'highlights', icon: '⭐', label: 'বৈশিষ্ট্য' },
    { id: 'mission', icon: '🎯', label: 'লক্ষ্য ও রূপকল্প' },
  ];
  activeSection = signal('banner');

  busy(): boolean {
    return this.loading() || this.saving() || this.processing() !== null;
  }

  imageText(value: string): string {
    if (!value) return 'PC থেকে ছবি বাছাই করতে ক্লিক করুন';
    return value.startsWith('data:') ? 'PC থেকে বাছাই করা ছবি' : value;
  }

  setImage(key: ImageKey, value: string): void {
    if (key === 'banner') this.form.bannerImage = value;
    else this.form.principal.image = value;
  }

  pasteUrl(key: ImageKey): void {
    const url = window.prompt('ছবির লিংক (URL) দিন')?.trim();
    if (url) this.setImage(key, url);
  }

  onFileSelected(event: Event, key: ImageKey): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // একই ফাইল আবার বাছাই করা যাবে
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
      this.errorMessage.set('JPG, PNG বা WEBP ছবি দিন (সর্বোচ্চ ১০ MB)।');
      return;
    }

    this.processing.set(key);
    try {
      this.setImage(key, await compress(file, IMAGE_RULES[key]));
      this.successMessage.set('ছবি যোগ হয়েছে। স্থায়ী করতে “সংরক্ষণ করুন” চাপুন।');
    } catch {
      this.errorMessage.set('ছবিটি পড়া যায়নি। অন্য একটি ছবি দিন।');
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

    // পরে এখানে API থেকে GET করবেন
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

    // পরে এখানে this.form ডাটাবেসে POST করবেন
    console.log('About payload:', this.form);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.form));
      this.successMessage.set('সংরক্ষণ হয়েছে (ডেমো, শুধু এই ব্রাউজারে)।');
    } catch {
      this.errorMessage.set('ব্রাউজারে জায়গা নেই। ছোট ছবি দিন।');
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

// ছবি ছোট করে base64 (JPEG) বানায়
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
    ctx.fillStyle = '#fff'; // স্বচ্ছ PNG যেন কালো না হয়
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    result = canvas.toDataURL('image/jpeg', quality);
    width *= 0.85;
    quality = Math.max(0.6, quality - 0.07);
  } while (result.length > rule.maxChars && width > 200);

  bitmap.close();
  return result;
}