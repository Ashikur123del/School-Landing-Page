import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GalleryService } from '../../../services/gallery/gallery.service';
import {
  GalleryPhotoRecord,
  PHOTO_CATEGORIES,
  emptyPhotoRecord,
  photoCategoryLabel,
} from '../../../services/gallery/gallery.model';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

@Component({
  selector: 'app-dashboard-photo-gallery',
  imports: [FormsModule],
  templateUrl: './dashboard-photo-gallery.html',
})
export class DashboardPhotoGallery implements OnInit {
  private galleryService = inject(GalleryService);
  private cdr = inject(ChangeDetectorRef);

  form: GalleryPhotoRecord = emptyPhotoRecord();
  photos = signal<GalleryPhotoRecord[]>([]);
  editingId = signal<string | null>(null);
  loading = signal(false);
  saving = signal(false);
  deletingId = signal<string | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  categories = PHOTO_CATEGORIES;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.galleryService.getPhotos().subscribe({
      next: (list) => {
        this.photos.set(list);
        this.loading.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Backend থেকে ছবি লোড হয়নি। Backend server চালু আছে কিনা দেখুন।');
        this.cdr.detectChanges();
      },
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.[0];
    if (!file) return;

    this.errorMessage.set('');
    if (!file.type.startsWith('image/')) {
      this.errorMessage.set('শুধু ছবি (jpg, png, webp) আপলোড করুন।');
      if (input) input.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      this.errorMessage.set('ছবির সাইজ ২ MB এর কম হতে হবে।');
      if (input) input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.form.image = typeof reader.result === 'string' ? reader.result : '';
      this.cdr.detectChanges();
    };
    reader.onerror = () => {
      this.errorMessage.set('ছবি পড়া যায়নি। আবার চেষ্টা করুন।');
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.form.image = '';
  }

  save(): void {
    if (this.saving()) return;

    const title = this.form.title.trim();
    if (!title) {
      this.errorMessage.set('ছবির শিরোনাম দিন।');
      this.successMessage.set('');
      return;
    }
    if (!this.form.image) {
      this.errorMessage.set('ছবি আপলোড করুন।');
      this.successMessage.set('');
      return;
    }

    const payload: GalleryPhotoRecord = {
      id: this.editingId() ?? '',
      title,
      category: this.form.category,
      eventDate: this.form.eventDate.trim(),
      image: this.form.image,
    };

    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const id = this.editingId();
    const request = id
      ? this.galleryService.updatePhoto(id, payload)
      : this.galleryService.createPhoto(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.successMessage.set(id ? 'ছবি আপডেট হয়েছে।' : 'ছবি যোগ হয়েছে।');
        this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving.set(false);
        this.errorMessage.set('সংরক্ষণ ব্যর্থ হয়েছে। Backend server চালু আছে কিনা দেখুন।');
        this.cdr.detectChanges();
      },
    });
  }

  edit(item: GalleryPhotoRecord): void {
    this.editingId.set(String(item.id ?? ''));
    this.form = {
      id: String(item.id ?? ''),
      title: item.title ?? '',
      category: item.category ?? 'national',
      eventDate: item.eventDate ?? '',
      image: item.image ?? '',
    };
    this.errorMessage.set('');
    this.successMessage.set('');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  cancelEdit(): void {
    this.resetForm();
    this.errorMessage.set('');
  }

  remove(item: GalleryPhotoRecord): void {
    if (this.deletingId()) return;
    if (
      typeof window !== 'undefined' &&
      !window.confirm(`"${item.title || 'এই ছবি'}" মুছে ফেলবেন?`)
    ) {
      return;
    }

    const id = String(item.id ?? '');
    this.deletingId.set(id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.galleryService.deletePhoto(id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set('ছবি মুছে ফেলা হয়েছে।');
        if (this.editingId() === id) this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: () => {
        this.deletingId.set(null);
        this.errorMessage.set('মুছে ফেলা ব্যর্থ হয়েছে। Backend server চালু আছে কিনা দেখুন।');
        this.cdr.detectChanges();
      },
    });
  }

  categoryLabel(item: GalleryPhotoRecord): string {
    return photoCategoryLabel(item.category);
  }

  private resetForm(): void {
    this.form = emptyPhotoRecord();
    this.editingId.set(null);
  }
}
