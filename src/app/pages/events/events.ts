import { Component, ChangeDetectorRef, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { EventsService } from '../../services/events/events.service';
import {
  EVENTS_DEFAULT,
  EventRecord,
  eventCategoryLabel,
} from '../../services/events/events.model';

export type EventStatusTab = 'all' | 'upcoming' | 'past';
export type EventCategory = 'all' | 'academic' | 'sports' | 'cultural' | 'seminar';

export interface SchoolEvent {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'all'>;
  categoryLabel: string;
  status: 'upcoming' | 'past';
  date: string;
  time: string;
  venue: string;
  organizer: string;
  image: string;
  summary: string;
  highlights: string[];
  registrationOpen?: boolean;
}

export interface EventRegistrationState {
  fullName: string;
  classOrRole: string;
  phone: string;
  note: string;
}

@Component({
  selector: 'app-events',
  imports: [RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events implements OnInit {
  private eventsService = inject(EventsService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage =
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80';

  private fallbackImage =
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80';

  selectedTab = signal<EventStatusTab>('all');
  selectedCategory = signal<EventCategory>('all');
  searchQuery = signal<string>('');
  selectedEvent = signal<SchoolEvent | null>(null);
  registrationEvent = signal<SchoolEvent | null>(null);
  confirmationMessage = signal<string>('');

  events = signal<SchoolEvent[]>(EVENTS_DEFAULT.map(toSchoolEvent));

  statusTabs: { key: EventStatusTab; label: string }[] = [
    { key: 'all', label: 'সকল ইভেন্ট' },
    { key: 'upcoming', label: 'আসন্ন ইভেন্ট' },
    { key: 'past', label: 'সম্পন্ন ইভেন্ট' },
  ];

  categoryFilters: { key: EventCategory; label: string }[] = [
    { key: 'all', label: 'সকল বিভাগ' },
    { key: 'academic', label: 'একাডেমিক' },
    { key: 'sports', label: 'ক্রীড়া' },
    { key: 'cultural', label: 'সাংস্কৃতিক' },
    { key: 'seminar', label: 'সেমিনার' },
  ];


  formState = signal<EventRegistrationState>({
    fullName: '',
    classOrRole: '',
    phone: '',
    note: '',
  });

  ngOnInit(): void {
    this.eventsService
      .getEvents()
      .pipe(catchError(() => of(null)))
      .subscribe((list) => {
        if (list && list.length) {
          this.events.set(list.map(toSchoolEvent));
        }
        this.cdr.detectChanges();
      });
  }

  upcomingCount = computed(
    () => this.events().filter((e) => e.status === 'upcoming').length
  );

  pastCount = computed(
    () => this.events().filter((e) => e.status === 'past').length
  );

  hasActiveFilter = computed(
    () =>
      this.selectedTab() !== 'all' ||
      this.selectedCategory() !== 'all' ||
      this.searchQuery().trim().length > 0
  );

  filteredEvents = computed(() => {
    const tab = this.selectedTab();
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();

    return this.events().filter((ev) => {
      if (tab !== 'all' && ev.status !== tab) return false;
      if (cat !== 'all' && ev.category !== cat) return false;
      if (q) {
        const matches =
          ev.title.toLowerCase().includes(q) ||
          ev.venue.toLowerCase().includes(q) ||
          ev.organizer.toLowerCase().includes(q) ||
          ev.summary.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  });

  selectTab(tab: EventStatusTab): void {
    this.selectedTab.set(tab);
  }

  selectCategory(category: EventCategory): void {
    this.selectedCategory.set(category);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  clearFilters(): void {
    this.selectedTab.set('all');
    this.selectedCategory.set('all');
    this.searchQuery.set('');
  }

  openDetails(event: SchoolEvent): void {
    this.selectedEvent.set(event);
  }

  closeDetails(): void {
    this.selectedEvent.set(null);
  }

  openRegistration(event: SchoolEvent): void {
    this.selectedEvent.set(null);
    this.confirmationMessage.set('');
    this.registrationEvent.set(event);
  }

  closeRegistration(): void {
    this.registrationEvent.set(null);
  }

  updateField(field: keyof EventRegistrationState, value: string): void {
    this.formState.update((prev) => ({ ...prev, [field]: value }));
  }

  submitRegistration(event: Event): void {
    event.preventDefault();
    const targetEvent = this.registrationEvent();
    const state = this.formState();

    if (!targetEvent || !state.fullName.trim() || !state.phone.trim()) {
      return;
    }

    this.confirmationMessage.set(
      `${state.fullName.trim()} — "${targetEvent.title}" ইভেন্টের জন্য আপনার অংশগ্রহণের অনুরোধ নথিভুক্ত হয়েছে।`
    );

    this.formState.set({
      fullName: '',
      classOrRole: '',
      phone: '',
      note: '',
    });
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    if (img && img.src !== this.fallbackImage) {
      img.src = this.fallbackImage;
    }
  }
}

function toSchoolEvent(record: EventRecord): SchoolEvent {
  const category =
    record.category === 'sports' ||
      record.category === 'cultural' ||
      record.category === 'seminar'
      ? record.category
      : 'academic';

  return {
    id: String(record.id ?? ''),
    title: record.title ?? '',
    category,
    categoryLabel: eventCategoryLabel(category),
    status: record.status === 'past' ? 'past' : 'upcoming',
    date: record.date ?? '',
    time: record.time ?? '',
    venue: record.venue ?? '',
    organizer: record.organizer ?? '',
    image: record.image || '',
    summary: record.summary ?? '',
    highlights: Array.isArray(record.highlights) ? record.highlights : [],
    registrationOpen: !!record.registrationOpen,
  };
}
