import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  LucideArrowRight,
  LucideBookOpen,
  LucideBuilding2,
  LucideCalendarDays,
  LucideDynamicIcon,
  LucideIconInput,
  LucideImage,
  LucideImages,
  LucideInfo,
  LucideTarget,
  LucideVideo,
} from '@lucide/angular';
import { BannersService } from '../../../services/banners/banners.service';
import { EventsService } from '../../../services/events/events.service';
import { GalleryService } from '../../../services/gallery/gallery.service';

interface OverviewCard {
  label: string;
  description: string;
  path: string;
  icon: LucideIconInput;
  count: () => number | null;
  accent: string;
}

@Component({
  selector: 'app-dashboard-home',
  imports: [RouterLink, LucideDynamicIcon],
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.css',
})
export class DashboardHome implements OnInit {
  private bannersService = inject(BannersService);
  private galleryService = inject(GalleryService);
  private eventsService = inject(EventsService);
  private cdr = inject(ChangeDetectorRef);

  loading = signal(false);
  loadFailed = signal(false);
  bannerCount = signal<number | null>(null);
  photoCount = signal<number | null>(null);
  videoCount = signal<number | null>(null);
  eventCount = signal<number | null>(null);

  readonly arrowIcon = LucideArrowRight;

  cards: OverviewCard[] = [
    {
      label: 'ব্যানার',
      description: 'হোম পেজের স্লাইডার ব্যানার আপলোড ও এডিট করুন।',
      path: '/dashboard/banner',
      icon: LucideImage,
      count: this.bannerCount,
      accent: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'ফটো গ্যালারি',
      description: 'গ্যালারির ছবি আপলোড ও ম্যানেজ করুন।',
      path: '/dashboard/photo-gallery',
      icon: LucideImages,
      count: this.photoCount,
      accent: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'ভিডিও গ্যালারি',
      description: 'গ্যালারির ভিডিও লিংক ও থাম্বনেইল যোগ করুন।',
      path: '/dashboard/video-gallery',
      icon: LucideVideo,
      count: this.videoCount,
      accent: 'bg-rose-50 text-rose-700',
    },
    {
      label: 'ইভেন্টস',
      description: 'আসন্ন ও সম্পন্ন ইভেন্টের তথ্য আপলোড করুন।',
      path: '/dashboard/events',
      icon: LucideCalendarDays,
      count: this.eventCount,
      accent: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'About Us',
      description: 'স্কুলের পরিচিতি, পরিসংখ্যান ও প্রধান শিক্ষকের কথা।',
      path: '/dashboard/about',
      icon: LucideInfo,
      count: () => null,
      accent: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Mission & Vision',
      description: 'লক্ষ্য, রূপকল্প, মূল্যবোধ ও উদ্দেশ্য সম্পাদনা করুন।',
      path: '/dashboard/mission-vision',
      icon: LucideTarget,
      count: () => null,
      accent: 'bg-teal-50 text-teal-700',
    },
    {
      label: 'Infrastructure',
      description: 'ভবন ও সুবিধার তথ্য ও ছবি আপডেট করুন।',
      path: '/dashboard/infrastructure',
      icon: LucideBuilding2,
      count: () => null,
      accent: 'bg-sky-50 text-sky-700',
    },
    {
      label: 'Curriculum',
      description: 'শ্রেণিভিত্তিক পাঠ্যক্রম ও মূল্যায়ন নির্দেশনা।',
      path: '/dashboard/curriculum',
      icon: LucideBookOpen,
      count: () => null,
      accent: 'bg-purple-50 text-purple-700',
    },
  ];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.loadFailed.set(false);

    forkJoin({
      banners: this.bannersService.getBanners().pipe(catchError(() => of(null))),
      photos: this.galleryService.getPhotos().pipe(catchError(() => of(null))),
      videos: this.galleryService.getVideos().pipe(catchError(() => of(null))),
      events: this.eventsService.getEvents().pipe(catchError(() => of(null))),
    }).subscribe((res) => {
      this.bannerCount.set(res.banners ? res.banners.length : null);
      this.photoCount.set(res.photos ? res.photos.length : null);
      this.videoCount.set(res.videos ? res.videos.length : null);
      this.eventCount.set(res.events ? res.events.length : null);
      this.loadFailed.set(!res.banners && !res.photos && !res.videos && !res.events);
      this.loading.set(false);
      this.cdr.detectChanges();
    });
  }

  totalItems(): number {
    return (
      (this.bannerCount() ?? 0) +
      (this.photoCount() ?? 0) +
      (this.videoCount() ?? 0) +
      (this.eventCount() ?? 0)
    );
  }
}
