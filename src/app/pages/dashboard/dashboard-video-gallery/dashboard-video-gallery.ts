import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GalleryService } from '../../../services/gallery/gallery.service';
import {
  GalleryVideoRecord,
  VIDEO_CATEGORIES,
  emptyVideoRecord,
  toEmbedUrl,
  videoCategoryLabel,
} from '../../../services/gallery/gallery.model';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

@Component({
  selector: 'app-dashboard-video-gallery',
  imports: [FormsModule],
  templateUrl: './dashboard-video-gallery.html',
})
export class DashboardVideoGallery implements OnInit {
  private galleryService = inject(GalleryService);
  private cdr = inject(ChangeDetectorRef);

  form: GalleryVideoRecord = emptyVideoRecord();
  videos = signal<GalleryVideoRecord[]>([]);
  editingId = signal<string | null>(null);
  loading = signal(false);
  saving = signal(false);
  deletingId = signal<string | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  categories = VIDEO_CATEGORIES;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.galleryService.getVideos().subscribe({
      next: (list) => {
        this.videos.set(list);
        this.loading.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Backend থেকে ভিডিও লোড হয়নি। Backend server চালু আছে কিনা দেখুন।');
        this.cdr.detectChanges();
      },
    });
  }

  onThumbnailSelected(event: Event): void {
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
      this.form.thumbnail = typeof reader.result === 'string' ? reader.result : '';
      this.cdr.detectChanges();
    };
    reader.onerror = () => {
      this.errorMessage.set('ছবি পড়া যায়নি। আবার চেষ্টা করুন।');
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  removeThumbnail(): void {
    this.form.thumbnail = '';
  }

  save(): void {
    if (this.saving()) return;

    const title = this.form.title.trim();
    if (!title) {
      this.errorMessage.set('ভিডিওর শিরোনাম দিন।');
      this.successMessage.set('');
      return;
    }
    const embedUrl = toEmbedUrl(this.form.embedUrl);
    if (!embedUrl) {
      this.errorMessage.set('ভিডিও লিংক দিন (যেমন YouTube লিংক)।');
      this.successMessage.set('');
      return;
    }

    const payload: GalleryVideoRecord = {
      id: this.editingId() ?? '',
      title,
      category: this.form.category,
      duration: this.form.duration.trim(),
      eventLabel: this.form.eventLabel.trim(),
      description: this.form.description.trim(),
      thumbnail: this.form.thumbnail,
      embedUrl,
    };

    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const id = this.editingId();
    const request = id
      ? this.galleryService.updateVideo(id, payload)
      : this.galleryService.createVideo(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.successMessage.set(id ? 'ভিডিও আপডেট হয়েছে।' : 'ভিডিও যোগ হয়েছে।');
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

  edit(item: GalleryVideoRecord): void {
    this.editingId.set(String(item.id ?? ''));
    this.form = {
      id: String(item.id ?? ''),
      title: item.title ?? '',
      category: item.category ?? 'events',
      duration: item.duration ?? '',
      eventLabel: item.eventLabel ?? '',
      description: item.description ?? '',
      thumbnail: item.thumbnail ?? '',
      embedUrl: item.embedUrl ?? '',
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

  remove(item: GalleryVideoRecord): void {
    if (this.deletingId()) return;
    if (
      typeof window !== 'undefined' &&
      !window.confirm(`"${item.title || 'এই ভিডিও'}" মুছে ফেলবেন?`)
    ) {
      return;
    }

    const id = String(item.id ?? '');
    this.deletingId.set(id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.galleryService.deleteVideo(id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set('ভিডিও মুছে ফেলা হয়েছে।');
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

  categoryLabel(item: GalleryVideoRecord): string {
    return videoCategoryLabel(item.category);
  }

  private resetForm(): void {
    this.form = emptyVideoRecord();
    this.editingId.set(null);
  }
}
