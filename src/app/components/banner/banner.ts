import {
  Component,
  OnDestroy,
  afterNextRender,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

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
export class Banner implements OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private autoPlayInterval: ReturnType<typeof setInterval> | null = null;

  activeIndex = signal<number>(0);

  slides: BannerSlide[] = [
    {
      id: 0,
      badge: 'EIIN: 108451 • School Code: 1131 • College Code: 1835 • Thana: 19',
      title: 'এ. কে. স্কুল এন্ড কলেজ',
      subtitle: 'সুশৃঙ্খল পরিবেশ, মানসম্মত শিক্ষা ও নৈতিক চরিত্র গঠনে অঙ্গীকারবদ্ধ।',
      image:
        'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=80&h=900',
      alt: 'এ. কে. স্কুল এন্ড কলেজ ক্যাম্পাস',
    },
    {
      id: 1,
      badge: 'Quality Education & Modern Facilities',
      title: 'মানসম্মত পাঠদান ও আধুনিক শিক্ষাব্যবস্থা',
      subtitle: 'অভিজ্ঞ শিক্ষক, সমৃদ্ধ লাইব্রেরি, ল্যাবরেটরি ও সহশিক্ষা কার্যক্রমে সমৃদ্ধ ক্যাম্পাস।',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1920&q=80&h=900',
      alt: 'পাঠদান ও শিক্ষার পরিবেশ',
    },
    {
      id: 2,
      badge: 'Building Future Leaders',
      title: 'উজ্জ্বল ভবিষ্যতের পথে অগ্রযাত্রা',
      subtitle: 'শিক্ষার্থীদের মেধা, সৃজনশীলতা ও নেতৃত্বের বিকাশে আমরা সদা নিবেদিত।',
      image:
        'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1920&q=80&h=900',
      alt: 'শিক্ষার্থীদের সাফল্য ও ভবিষ্যৎ',
    },
  ];

  constructor() {
    afterNextRender(() => {
      this.startAutoPlay();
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