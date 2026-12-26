import { ChangeDetectorRef, Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { GalleryService } from '../../services/gallery/gallery.service';
import {
  GalleryVideoRecord,
  videoCategoryBadge,
  videoCategoryLabel,
} from '../../services/gallery/gallery.model';

export type VideoCategory = 'all' | 'events' | 'sports-culture' | 'academics-club';

export interface GalleryVideo {
  id: string;
  title: string;
  category: Exclude<VideoCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  eventLabel: string;
  description: string;
  thumbnail: string;
  embedUrl: string;
  badgeClass: string;
}

@Component({
  selector: 'app-video-gallery',
  imports: [RouterLink],
  templateUrl: './video-gallery.html',
  styleUrl: './video-gallery.css',
})
export class VideoGallery implements OnInit {
  private sanitizer = inject(DomSanitizer);
  private galleryService = inject(GalleryService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage =
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80';

  selectedCategory = signal<VideoCategory>('all');
  searchQuery = signal<string>('');
  activeIndex = signal<number | null>(null);

  filterTabs: { key: VideoCategory; label: string }[] = [
    { key: 'all', label: 'সব ভিডিও' },
    { key: 'events', label: 'জাতীয় দিবস ও সংবর্ধনা' },
    { key: 'sports-culture', label: 'ক্রীড়া ও সাংস্কৃতিক' },
    { key: 'academics-club', label: 'বিজ্ঞান, বিতর্ক ও ক্লাব' },
  ];

  videoList = signal<GalleryVideo[]>([
    {
      id: 'vid-victory-day',
      title: 'মহান বিজয় দিবস ও জাতীয় দিবস বিশেষ আয়োজন',
      category: 'events',
      categoryLabel: 'জাতীয় দিবস ও সংবর্ধনা',
      duration: '05:40',
      eventLabel: 'বিশেষ অনুষ্ঠান কভারেজ',
      description:
        'শিক্ষক ও শিক্ষার্থীদের অংশগ্রহণে জাতীয় দিবস উদযাপন, আলোচনা সভা ও দেশাত্মবোধক পরিবেশনার ভিডিও ঝলক।',
      thumbnail:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      id: 'vid-sports',
      title: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরস্কার বিতরণী',
      category: 'sports-culture',
      categoryLabel: 'ক্রীড়া ও সাংস্কৃতিক',
      duration: '07:15',
      eventLabel: 'বার্ষিক ক্রীড়া উৎসব',
      description:
        'ট্র্যাক ইভেন্ট, দলগত খেলাধুলা, মার্চ-পাস্ট এবং বিজয়ীদের হাতে পুরস্কার তুলে দেওয়ার নির্বাচিত ভিডিও মুহূর্ত।',
      thumbnail:
        'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'vid-science',
      title: 'বিজ্ঞান মেলা ও প্রজেক্ট উপস্থাপনা',
      category: 'academics-club',
      categoryLabel: 'বিজ্ঞান, বিতর্ক ও ক্লাব',
      duration: '06:20',
      eventLabel: 'বিজ্ঞান ও উদ্ভাবন',
      description:
        'শিক্ষার্থীদের তৈরি বিজ্ঞান ও প্রযুক্তিভিত্তিক প্রজেক্টগুলোর ব্যাখ্যা এবং প্রদর্শনীর ভিডিও সংকলন।',
      thumbnail:
        'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'vid-cultural',
      title: 'বার্ষিক সাংস্কৃতিক সন্ধ্যা ও আবৃত্তি',
      category: 'sports-culture',
      categoryLabel: 'ক্রীড়া ও সাংস্কৃতিক',
      duration: '08:05',
      eventLabel: 'সাংস্কৃতিক অনুষ্ঠান',
      description:
        'কবিতা আবৃত্তি, সংগীত, নৃত্য ও নাটিকার মাধ্যমে শিক্ষার্থীদের সৃজনশীল পরিবেশনার ভিডিও।',
      thumbnail:
        'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'vid-debate',
      title: 'আন্তঃশ্রেণি বিতর্ক ও কুইজ প্রতিযোগিতা',
      category: 'academics-club',
      categoryLabel: 'বিজ্ঞান, বিতর্ক ও ক্লাব',
      duration: '04:50',
      eventLabel: 'সহশিক্ষা ও নেতৃত্ব',
      description:
        'যুক্তি, উপস্থাপনা ও বিশ্লেষণ দক্ষতা যাচাইয়ে শিক্ষার্থীদের বিতর্ক ও কুইজ পর্বের অংশবিশেষ।',
      thumbnail:
        'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'vid-orientation',
      title: 'নবীন বরণ ও কৃতি শিক্ষার্থী সংবর্ধনা',
      category: 'events',
      categoryLabel: 'জাতীয় দিবস ও সংবর্ধনা',
      duration: '06:55',
      eventLabel: 'সংবর্ধনা অনুষ্ঠান',
      description:
        'নবীন শিক্ষার্থীদের বরণ এবং বোর্ড পরীক্ষায় ভালো ফলাফল অর্জনকারীদের সংবর্ধনা অনুষ্ঠানের ভিডিও।',
      thumbnail:
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    },
  ]);

  ngOnInit(): void {
    this.galleryService
      .getVideos()
      .pipe(catchError(() => of(null)))
      .subscribe((list) => {
        if (list && list.length) {
          this.videoList.set(list.map(toGalleryVideo));
        }
        this.cdr.detectChanges();
      });
  }

  featuredVideo = computed(() => this.videoList()[0] ?? null);

  filteredVideos = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.videoList().filter((video) => {
      const matchesCategory = category === 'all' || video.category === category;
      const matchesQuery =
        !query ||
        video.title.toLowerCase().includes(query) ||
        video.description.toLowerCase().includes(query) ||
        video.eventLabel.toLowerCase().includes(query) ||
        video.categoryLabel.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  });

  activeVideo = computed(() => {
    const idx = this.activeIndex();
    const list = this.filteredVideos();
    if (idx === null || idx < 0 || idx >= list.length) {
      return null;
    }
    return list[idx];
  });

  safeActiveVideoUrl = computed<SafeResourceUrl | null>(() => {
    const current = this.activeVideo();
    if (!current) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(current.embedUrl);
  });

  @HostListener('window:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.activeIndex() === null) return;

    if (event.key === 'Escape') {
      this.closeVideo();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prevVideo();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextVideo();
    }
  }

  selectCategory(category: VideoCategory): void {
    this.selectedCategory.set(category);
    this.activeIndex.set(null);
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
    this.activeIndex.set(null);
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
    this.activeIndex.set(null);
  }

  openFeaturedVideo(): void {
    const featured = this.featuredVideo();
    if (!featured) return;

    const list = this.filteredVideos();
    const indexInFiltered = list.findIndex((v) => v.id === featured.id);

    if (indexInFiltered !== -1) {
      this.activeIndex.set(indexInFiltered);
      return;
    }

    this.selectedCategory.set('all');
    this.searchQuery.set('');
    this.activeIndex.set(0);
  }

  openVideo(index: number): void {
    this.activeIndex.set(index);
  }

  closeVideo(): void {
    this.activeIndex.set(null);
  }

  prevVideo(): void {
    const idx = this.activeIndex();
    const total = this.filteredVideos().length;
    if (idx === null || total === 0) return;
    this.activeIndex.set((idx - 1 + total) % total);
  }

  nextVideo(): void {
    const idx = this.activeIndex();
    const total = this.filteredVideos().length;
    if (idx === null || total === 0) return;
    this.activeIndex.set((idx + 1) % total);
  }
}

function toGalleryVideo(record: GalleryVideoRecord, index: number): GalleryVideo {
  const category =
    record.category === 'events' ||
    record.category === 'sports-culture' ||
    record.category === 'academics-club'
      ? record.category
      : 'events';

  return {
    id: String(record.id ?? '') || `video-${index + 1}`,
    title: record.title ?? '',
    category,
    categoryLabel: videoCategoryLabel(category),
    duration: record.duration ?? '',
    eventLabel: record.eventLabel ?? '',
    description: record.description ?? '',
    thumbnail: record.thumbnail ?? '',
    embedUrl: record.embedUrl ?? '',
    badgeClass: videoCategoryBadge(category),
  };
}