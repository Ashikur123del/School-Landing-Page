import { ChangeDetectorRef, Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { GalleryService } from '../../services/gallery/gallery.service';
import {
  GalleryPhotoRecord,
  photoCategoryBadge,
  photoCategoryLabel,
} from '../../services/gallery/gallery.model';

export type GalleryCategory = 'all' | 'national' | 'sports-culture' | 'science-club' | 'ceremony';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  eventDate: string;
  image: string;
  badgeClass: string;
}

@Component({
  selector: 'app-photo-gallery',
  imports: [RouterLink],
  templateUrl: './photo-gallery.html',
  styleUrl: './photo-gallery.css',
})
export class PhotoGallery implements OnInit {
  private galleryService = inject(GalleryService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage =
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=80';

  selectedCategory = signal<GalleryCategory>('all');
  activeIndex = signal<number | null>(null);

  filterTabs: { key: GalleryCategory; label: string }[] = [
    { key: 'all', label: 'সব মুহূর্ত (All)' },
    { key: 'national', label: 'জাতীয় দিবস' },
    { key: 'sports-culture', label: 'ক্রীড়া ও সংস্কৃতি' },
    { key: 'science-club', label: 'বিজ্ঞান ও বিতর্ক' },
    { key: 'ceremony', label: 'সংবর্ধনা ও পুরস্কার' },
  ];

  photoList = signal<GalleryPhoto[]>([
    {
      id: 'national-1',
      title: 'মহান স্বাধীনতা ও বিজয় দিবস উদযাপন',
      category: 'national',
      categoryLabel: 'জাতীয় দিবস',
      eventDate: '১৬ ডিসেম্বর ও ২৬ মার্চ',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      id: 'sports-1',
      title: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ও প্যারেড',
      category: 'sports-culture',
      categoryLabel: 'ক্রীড়া ও সংস্কৃতি',
      eventDate: 'বার্ষিক ক্রীড়া সপ্তাহ',
      image:
        'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'science-1',
      title: 'আন্তঃশ্রেণি বিজ্ঞান মেলা ও প্রজেক্ট প্রদর্শনী',
      category: 'science-club',
      categoryLabel: 'বিজ্ঞান ও বিতর্ক',
      eventDate: 'বার্ষিক বিজ্ঞান মেলা',
      image:
        'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'ceremony-1',
      title: 'কৃতি শিক্ষার্থী সংবর্ধনা ও পুরস্কার বিতরণ',
      category: 'ceremony',
      categoryLabel: 'সংবর্ধনা ও পুরস্কার',
      eventDate: 'বার্ষিক পুরস্কার বিতরণী',
      image:
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      id: 'culture-2',
      title: 'বার্ষিক সাংস্কৃতিক অনুষ্ঠান ও দেয়ালিকা প্রকাশ',
      category: 'sports-culture',
      categoryLabel: 'ক্রীড়া ও সংস্কৃতি',
      eventDate: 'সাংস্কৃতিক উৎসব',
      image:
        'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'debate-2',
      title: 'বিতর্ক প্রতিযোগিতা ও কুইজ উৎসব',
      category: 'science-club',
      categoryLabel: 'বিজ্ঞান ও বিতর্ক',
      eventDate: 'সহশিক্ষা কার্যক্রম',
      image:
        'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'ceremony-2',
      title: 'নবীন বরণ ও বিদায় সংবর্ধনা অনুষ্ঠান',
      category: 'ceremony',
      categoryLabel: 'সংবর্ধনা ও পুরস্কার',
      eventDate: 'একাদশ শ্রেণি ও বিদায়ী ব্যাচ',
      image:
        'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      id: 'national-2',
      title: 'আন্তর্জাতিক মাতৃভাষা দিবস ও প্রভাতফেরি',
      category: 'national',
      categoryLabel: 'জাতীয় দিবস',
      eventDate: '২১ ফেব্রুয়ারি',
      image:
        'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    },
  ]);

  ngOnInit(): void {
    this.galleryService
      .getPhotos()
      .pipe(catchError(() => of(null)))
      .subscribe((list) => {
        if (list && list.length) {
          this.photoList.set(list.map(toGalleryPhoto));
        }
        this.cdr.detectChanges();
      });
  }

  filteredPhotos = computed(() => {
    const current = this.selectedCategory();
    if (current === 'all') {
      return this.photoList();
    }
    return this.photoList().filter((photo) => photo.category === current);
  });

  activePhoto = computed(() => {
    const idx = this.activeIndex();
    const list = this.filteredPhotos();
    if (idx === null || idx < 0 || idx >= list.length) {
      return null;
    }
    return list[idx];
  });

  @HostListener('window:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.activeIndex() === null) return;

    if (event.key === 'Escape') {
      this.closePhoto();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prevPhoto();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextPhoto();
    }
  }

  selectCategory(category: GalleryCategory): void {
    this.selectedCategory.set(category);
    this.activeIndex.set(null);
  }

  openPhoto(index: number): void {
    this.activeIndex.set(index);
  }

  closePhoto(): void {
    this.activeIndex.set(null);
  }

  prevPhoto(): void {
    const idx = this.activeIndex();
    const total = this.filteredPhotos().length;
    if (idx === null || total === 0) return;
    this.activeIndex.set((idx - 1 + total) % total);
  }

  nextPhoto(): void {
    const idx = this.activeIndex();
    const total = this.filteredPhotos().length;
    if (idx === null || total === 0) return;
    this.activeIndex.set((idx + 1) % total);
  }
}

function toGalleryPhoto(record: GalleryPhotoRecord, index: number): GalleryPhoto {
  const category =
    record.category === 'national' ||
    record.category === 'sports-culture' ||
    record.category === 'science-club' ||
    record.category === 'ceremony'
      ? record.category
      : 'national';

  return {
    id: String(record.id ?? '') || `photo-${index + 1}`,
    title: record.title ?? '',
    category,
    categoryLabel: photoCategoryLabel(category),
    eventDate: record.eventDate ?? '',
    image: record.image ?? '',
    badgeClass: photoCategoryBadge(category),
  };
}