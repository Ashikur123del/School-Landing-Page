import {
  Component,
  ChangeDetectorRef,
  OnDestroy,
  OnInit,
  afterNextRender,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { BannersService } from '../../services/banners/banners.service';
import { BANNERS_DEFAULT, BannerRecord } from '../../services/banners/banners.model';

export interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-banner',
  imports: [],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class Banner implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private bannersService = inject(BannersService);
  private cdr = inject(ChangeDetectorRef);
  private autoPlayInterval: ReturnType<typeof setInterval> | null = null;

  activeIndex = signal<number>(0);

  slides: BannerSlide[] = BANNERS_DEFAULT.map(toBannerSlide);

  constructor() {
    afterNextRender(() => {
      this.startAutoPlay();
    });
  }

  ngOnInit(): void {
    this.bannersService
      .getBanners()
      .pipe(catchError(() => of(null)))
      .subscribe((list) => {
        if (list && list.length) {
          this.slides = list.map(toBannerSlide);
          if (this.activeIndex() >= this.slides.length) {
            this.activeIndex.set(0);
          }
        }
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.clearAutoPlay();
  }

  private startAutoPlay(): void {
    if (!this.isBrowser) return;
    this.clearAutoPlay();
    this.autoPlayInterval = setInterval(() => {
      this.activeIndex.update((prev) => (prev + 1) % this.slides.length);
    }, 5000);
  }

  private clearAutoPlay(): void {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  nextSlide(): void {
    this.activeIndex.update((prev) => (prev + 1) % this.slides.length);
    this.startAutoPlay();
  }

  prevSlide(): void {
    this.activeIndex.update((prev) => (prev - 1 + this.slides.length) % this.slides.length);
    this.startAutoPlay();
  }

  goToSlide(index: number): void {
    if (index < 0 || index >= this.slides.length) return;
    this.activeIndex.set(index);
    this.startAutoPlay();
  }

  pauseAutoPlay(): void {
    this.clearAutoPlay();
  }

  resumeAutoPlay(): void {
    this.startAutoPlay();
  }
}

function toBannerSlide(record: BannerRecord, index: number): BannerSlide {
  const numericId = Number(record.id);
  return {
    id: Number.isFinite(numericId) && record.id !== '' ? numericId : index + 1,
    badge: record.badge ?? '',
    title: record.title ?? '',
    subtitle: record.subtitle ?? '',
    image: record.image ?? '',
    alt: record.alt || record.title || '',
  };
}