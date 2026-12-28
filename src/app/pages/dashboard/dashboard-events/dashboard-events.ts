import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventsService } from '../../../services/events/events.service';
import {
  EVENT_CATEGORIES,
  EVENT_STATUSES,
  EventRecord,
  emptyEventRecord,
  eventCategoryLabel,
} from '../../../services/events/events.model';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

@Component({
  selector: 'app-dashboard-events',
  imports: [FormsModule],
  templateUrl: './dashboard-events.html',
})
export class DashboardEvents implements OnInit {
  private eventsService = inject(EventsService);
  private cdr = inject(ChangeDetectorRef);

  form: EventRecord = emptyEventRecord();
  events = signal<EventRecord[]>([]);
  editingId = signal<string | null>(null);
  loading = signal(false);
  saving = signal(false);
  deletingId = signal<string | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  categories = EVENT_CATEGORIES;
  statuses = EVENT_STATUSES;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.eventsService.getEvents().subscribe({
      next: (list) => {
        this.events.set(list);
        this.loading.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Could not load events from the backend. Please check that the backend server is running.');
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
      this.errorMessage.set('Please upload an image (jpg, png, webp) only.');
      if (input) input.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      this.errorMessage.set('The image must be smaller than 2 MB.');
      if (input) input.value = '';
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

  addHighlight(): void {
    this.form.highlights.push('');
  }

  removeHighlight(index: number): void {
    this.form.highlights.splice(index, 1);
  }

  save(): void {
    if (this.saving()) return;

    const title = this.form.title.trim();
    if (!title) {
      this.errorMessage.set('Please enter the event name.');
      this.successMessage.set('');
      return;
    }

    const payload: EventRecord = {
      id: this.editingId() ?? '',
      title,
      category: this.form.category,
      status: this.form.status,
      date: this.form.date.trim(),
      time: this.form.time.trim(),
      venue: this.form.venue.trim(),
      organizer: this.form.organizer.trim(),
      image: this.form.image,
      summary: this.form.summary.trim(),
      highlights: this.form.highlights.map((h) => h.trim()).filter(Boolean),
      registrationOpen: this.form.status === 'upcoming' && !!this.form.registrationOpen,
    };

    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const id = this.editingId();
    const request = id
      ? this.eventsService.updateEvent(id, payload)
      : this.eventsService.createEvent(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.successMessage.set(id ? 'Event updated.' : 'Event added.');
        this.resetForm();
        this.load();
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving.set(false);
        this.errorMessage.set('Could not save. Please check that the backend server is running.');
        this.cdr.detectChanges();
      },
    });
  }

  edit(item: EventRecord): void {
    this.editingId.set(item.id);
    this.form = {
      id: item.id,
      title: item.title ?? '',
      category: item.category ?? 'academic',
      status: item.status ?? 'upcoming',
      date: item.date ?? '',
      time: item.time ?? '',
      venue: item.venue ?? '',
      organizer: item.organizer ?? '',
      image: item.image ?? '',
      summary: item.summary ?? '',
      highlights: Array.isArray(item.highlights) ? [...item.highlights] : [],
      registrationOpen: !!item.registrationOpen,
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

  remove(item: EventRecord): void {
    if (this.deletingId()) return;
    if (typeof window !== 'undefined' && !window.confirm(`Delete the event "${item.title}"?`)) {
      return;
    }

    this.deletingId.set(item.id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.eventsService.deleteEvent(item.id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.successMessage.set('Event deleted.');
        if (this.editingId() === item.id) this.resetForm();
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

  categoryLabel(item: EventRecord): string {
    return eventCategoryLabel(item.category);
  }

  private resetForm(): void {
    this.form = emptyEventRecord();
    this.editingId.set(null);
  }
}