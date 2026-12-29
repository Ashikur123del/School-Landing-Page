import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GalleryService } from '../../../services/gallery/gallery.service';
import {
  GalleryPhotoRecord,
  PHOTO_CATEGORIES,
  emptyPhotoRecord,
} from '../../../services/gallery/gallery.model';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

const CATEGORY_LABELS: Record<string, string> = {
  national: 'National Days',
  'sports-culture': 'Sports & Culture',
  'science-club': 'Science & Debate',
  ceremony: 'Reception & Awards',
};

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
  dragging = signal(false);
  deletingId = signal<string | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  categories = PHOTO_CATEGORIES.map((c) => ({ value: c.value, label: CATEGORY_LABELS[c.value] ?? c.value }));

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
        this.errorMessage.set('Could not load photos. Please check that the backend server is running.');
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
      this.form.image = typeof reader.result === 'string' ? reader.result : '';
      this.cdr.detectChanges();
    };
    reader.onerror = () => {
      this.errorMessage.set('Could not read the image. Please try again.');
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.form.image = '';
  }

  save(): void {
    if (this.saving()) return;
    this.successMessage.set('');

    const title = this.form.title.trim();
    if (!title) {
      this.errorMessage.set('Please enter a photo title.');
      return;
    }
    if (!this.form.image) {
      this.errorMessage.set('Please upload a photo.');
      return;
    }

    const id = this.editingId();
    const payload: GalleryPhotoRecord = {
      id: id ?? '',
      title,
      category: this.form.category,
      eventDate: this.form.eventDate.trim(),
      image: this.form.image,
    };

    this.saving.set(true);
    this.errorMessage.set('');

    const request = id
      ? this.galleryService.updatePhoto(id, payload)
      : this.galleryService.createPhoto(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.successMessage.set(id ? 'Photo updated.' : 'Photo added.');
        this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.saving.set(false);
        this.errorMessage.set(
          err?.status === 413
            ? 'The image is too large for the server. Increase the backend body limit.'
            : 'Could not save. Please check that the backend server is running.',
        );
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
    document.getElementById('photo-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.resetForm();
    this.errorMessage.set('');
  }

  remove(item: GalleryPhotoRecord): void {
    if (this.deletingId()) return;
    if (!window.confirm(`Delete "${item.title || 'this photo'}"?`)) return;

    const id = String(item.id ?? '');
    this.deletingId.set(id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.galleryService.deletePhoto(id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set('Photo deleted.');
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

  isDeleting(item: GalleryPhotoRecord): boolean {
    return this.deletingId() === String(item.id ?? '');
  }

  categoryLabel(item: GalleryPhotoRecord): string {
    return CATEGORY_LABELS[item.category] ?? item.category;
  }

  private resetForm(): void {
    this.form = emptyPhotoRecord();
    this.editingId.set(null);
  }
}