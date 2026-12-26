import { Component, ChangeDetectorRef, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  BannerRecord,
  emptyBannerRecord,
} from '../../../services/banners/banners.model';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

// Demo ছবি (SVG), যাতে backend বা internet ছাড়াই দেখা যায়
const demoImage = (from: string, to: string): string =>
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1200" height="500" fill="url(#g)"/><path d="M820 420V240l140-90 140 90v180z" fill="#fff" opacity=".25"/></svg>`,
  );

// Backend তৈরি হলে এই demo data বাদ দিয়ে service থেকে data আনবেন
const DEMO_BANNERS: BannerRecord[] = [
  {
    id: '1',
    badge: 'EIIN: 108451',
    title: 'এ. কে. স্কুল এন্ড কলেজ',
    subtitle: 'মানসম্মত শিক্ষা ও নৈতিকতার পথে আমাদের যাত্রা।',
    image: demoImage('#1d4ed8', '#0f172a'),
    alt: 'স্কুল ভবন',
  },
  {
    id: '2',
    badge: 'ভর্তি চলছে',
    title: 'নতুন শিক্ষাবর্ষে ভর্তি',
    subtitle: 'আসন সীমিত, আজই অফিসে যোগাযোগ করুন।',
    image: demoImage('#047857', '#064e3b'),
    alt: 'ভর্তি বিজ্ঞপ্তি',
  },
];

@Component({
  selector: 'app-dashboard-banner',
  imports: [FormsModule],
  templateUrl: './dashboard-banner.html',
})
export class DashboardBanner {
  private cdr = inject(ChangeDetectorRef);
  private toastTimer?: ReturnType<typeof setTimeout>;

  form: BannerRecord = emptyBannerRecord();
  banners = signal<BannerRecord[]>(DEMO_BANNERS);
  query = signal('');
  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.banners().filter((b) =>
      `${b.title} ${b.subtitle} ${b.badge}`.toLowerCase().includes(q),
    );
  });
  editingId = signal<string | null>(null);
  pendingDelete = signal<BannerRecord | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.[0];
    if (!file) return;

    this.errorMessage.set('');
    if (!file.type.startsWith('image/')) {
      this.errorMessage.set('শুধু ছবি (jpg, png, webp) আপলোড করুন।');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      this.errorMessage.set('ছবির সাইজ ২ MB এর কম হতে হবে।');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.form.image = typeof reader.result === 'string' ? reader.result : '';
      this.cdr.detectChanges();
    };
    reader.onerror = () => {
      this.errorMessage.set('ছবি পড়া যায়নি। আবার চেষ্টা করুন।');
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.form.image = '';
  }

  save(): void {
    const title = this.form.title.trim();
    if (!title) {
      this.showError('ব্যানারের শিরোনাম দিন।');
      return;
    }
    if (!this.form.image) {
      this.showError('ব্যানারের ছবি আপলোড করুন।');
      return;
    }

    const id = this.editingId();
    const payload: BannerRecord = {
      id: id ?? Date.now().toString(),
      badge: this.form.badge.trim(),
      title,
      subtitle: this.form.subtitle.trim(),
      image: this.form.image,
      alt: this.form.alt.trim() || title,
    };

    this.banners.update((list) =>
      id
        ? list.map((b) => (String(b.id) === id ? payload : b))
        : [payload, ...list],
    );
    this.resetForm();
    this.showSuccess(id ? 'ব্যানার আপডেট হয়েছে।' : 'ব্যানার যোগ হয়েছে।');
  }

  edit(item: BannerRecord): void {
    this.editingId.set(String(item.id ?? ''));
    this.form = { ...item };
    this.errorMessage.set('');
    this.successMessage.set('');
    if (typeof document !== 'undefined') {
      document.getElementById('banner-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  cancelEdit(): void {
    this.resetForm();
    this.errorMessage.set('');
  }

  confirmDelete(): void {
    const item = this.pendingDelete();
    if (!item) return;

    const id = String(item.id);
    this.banners.update((list) => list.filter((b) => String(b.id) !== id));
    if (this.editingId() === id) this.resetForm();
    this.pendingDelete.set(null);
    this.showSuccess('ব্যানার মুছে ফেলা হয়েছে।');
  }

  private showError(message: string): void {
    this.successMessage.set('');
    this.errorMessage.set(message);
  }

  private showSuccess(message: string): void {
    this.errorMessage.set('');
    this.successMessage.set(message);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.successMessage.set(''), 3000);
  }

  private resetForm(): void {
    this.form = emptyBannerRecord();
    this.editingId.set(null);
  }
}