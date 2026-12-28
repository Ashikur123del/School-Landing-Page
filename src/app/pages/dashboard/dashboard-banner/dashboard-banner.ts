import { Component, ChangeDetectorRef, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  BannerRecord,
  emptyBannerRecord,
} from '../../../services/banners/banners.model';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

// Demo images (SVG), so they show without a backend or internet
const demoImage = (from: string, to: string): string =>
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1200" height="500" fill="url(#g)"/><path d="M820 420V240l140-90 140 90v180z" fill="#fff" opacity=".25"/></svg>`,
  );

// Once the backend is ready, remove this demo data and load from the service
const DEMO_BANNERS: BannerRecord[] = [
  {
    id: '1',
    badge: 'EIIN: 108451',
    title: 'A. K. School and College',
    subtitle: 'Our journey toward quality education and strong values.',
    image: demoImage('#1d4ed8', '#0f172a'),
    alt: 'School building',
  },
  {
    id: '2',
    badge: 'Admission Open',
    title: 'Admission for the New Academic Year',
    subtitle: 'Seats are limited. Contact the office today.',
    image: demoImage('#047857', '#064e3b'),
    alt: 'Admission notice',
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
      this.errorMessage.set('Please upload an image (jpg, png, webp) only.');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      this.errorMessage.set('The image must be smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.form.image = typeof reader.result === 'string' ? reader.result : '';
      this.cdr.detectChanges();
    };
    reader.onerror = () => {
      this.errorMessage.set('Could not read the image. Please try again.');
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.form.image = '';
  }

  save(): void {
    const title = this.form.title.trim();
    if (!title) {
      this.showError('Please enter a banner title.');
      return;
    }
    if (!this.form.image) {
      this.showError('Please upload a banner image.');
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
    this.showSuccess(id ? 'Banner updated.' : 'Banner added.');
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
    this.showSuccess('Banner deleted.');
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