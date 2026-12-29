import { Component, ChangeDetectorRef, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GalleryService } from '../../../services/gallery/gallery.service';
import {
  GalleryVideoRecord,
  VIDEO_CATEGORIES,
  emptyVideoRecord,
  toEmbedUrl,
} from '../../../services/gallery/gallery.model';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

// 'campus-life' -> 'Campus Life', so labels are always English
const toLabel = (value: string): string =>
  value.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

// thumbnail that YouTube provides for watch, shorts, embed and youtu.be links
const youtubeThumb = (url: string): string => {
  const id = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1];
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
};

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
  dragging = signal(false);
  deletingId = signal<string | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  categories = VIDEO_CATEGORIES.map((c) => ({ value: c.value, label: toLabel(c.value) }));
  query = signal('');
  filter = signal('all');
  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.videos().filter(
      (v) =>
        (this.filter() === 'all' || v.category === this.filter()) &&
        `${v.title} ${v.eventLabel}`.toLowerCase().includes(q),
    );
  });

  // uploaded thumbnail first, otherwise the YouTube one
  thumb(video: GalleryVideoRecord): string {
    return video.thumbnail || youtubeThumb(video.embedUrl ?? '');
  }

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
        this.errorMessage.set('Could not load videos. Please check that the backend server is running.');
        this.cdr.detectChanges();
      },
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // allows choosing the same file again
    if (file) this.readImage(file);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) this.readImage(file);
  }

  private readImage(file: File): void {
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
      this.form.thumbnail = typeof reader.result === 'string' ? reader.result : '';
      this.cdr.detectChanges();
    };
    reader.onerror = () => {
      this.errorMessage.set('Could not read the image. Please try again.');
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  removeThumbnail(): void {
    this.form.thumbnail = '';
  }

  save(): void {
    if (this.saving()) return;
    this.successMessage.set('');

    const title = this.form.title.trim();
    if (!title) {
      this.errorMessage.set('Please enter a video title.');
      return;
    }
    const embedUrl = toEmbedUrl(this.form.embedUrl);
    if (!embedUrl) {
      this.errorMessage.set('Please enter a video link (for example, a YouTube link).');
      return;
    }

    const id = this.editingId();
    const payload: GalleryVideoRecord = {
      id: id ?? '',
      title,
      category: this.form.category,
      duration: this.form.duration.trim(),
      eventLabel: this.form.eventLabel.trim(),
      description: this.form.description.trim(),
      thumbnail: this.form.thumbnail || youtubeThumb(embedUrl),
      embedUrl,
    };

    this.saving.set(true);
    this.errorMessage.set('');

    const request = id
      ? this.galleryService.updateVideo(id, payload)
      : this.galleryService.createVideo(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.successMessage.set(id ? 'Video updated.' : 'Video added.');
        this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.saving.set(false);
        this.errorMessage.set(
          err?.status === 413
            ? 'The thumbnail is too large for the server. Increase the backend body limit.'
            : 'Could not save. Please check that the backend server is running.',
        );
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
      // keep an automatic thumbnail automatic, so it follows a changed link
      thumbnail: item.thumbnail === youtubeThumb(item.embedUrl ?? '') ? '' : (item.thumbnail ?? ''),
      embedUrl: item.embedUrl ?? '',
    };
    this.errorMessage.set('');
    this.successMessage.set('');
    document.getElementById('video-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.resetForm();
    this.errorMessage.set('');
  }

  remove(item: GalleryVideoRecord): void {
    if (this.deletingId()) return;
    if (!window.confirm(`Delete "${item.title || 'this video'}"?`)) return;

    const id = String(item.id ?? '');
    this.deletingId.set(id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.galleryService.deleteVideo(id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set('Video deleted.');
        if (this.editingId() === id) this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: () => {
        this.deletingId.set(null);
        this.errorMessage.set('Could not delete. Please check that the backend server is running.');
        this.cdr.detectChanges();
      },
    });
  }

  isDeleting(item: GalleryVideoRecord): boolean {
    return this.deletingId() === String(item.id ?? '');
  }

  categoryLabel(item: GalleryVideoRecord): string {
    return toLabel(item.category ?? '');
  }

  private resetForm(): void {
    this.form = emptyVideoRecord();
    this.editingId.set(null);
  }
}