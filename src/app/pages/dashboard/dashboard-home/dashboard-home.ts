import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  LucideArrowRight,
  LucideBookOpen,
  LucideBriefcase,
  LucideBuilding2,
  LucideCalendarDays,
  LucideDynamicIcon,
  LucideIconInput,
  LucideImage,
  LucideImages,
  LucideInfo,
  LucidePalette,
  LucidePanelBottom,
  LucidePhone,
  LucideTarget,
  LucideVideo,
} from '@lucide/angular';
import { BannersService } from '../../../services/banners/banners.service';
import { CareerService } from '../../../services/career/career.service';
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
  private careerService = inject(CareerService);
  private cdr = inject(ChangeDetectorRef);

  loading = signal(false);
  loadFailed = signal(false);
  bannerCount = signal<number | null>(null);
  photoCount = signal<number | null>(null);
  videoCount = signal<number | null>(null);
  eventCount = signal<number | null>(null);
  careerCount = signal<number | null>(null);

  readonly arrowIcon = LucideArrowRight;

  cards: OverviewCard[] = [
    {
      label: 'Footer',
      description: 'Edit the footer text, links, social icons and phone number.',
      path: '/dashboard/footer',
      icon: LucidePanelBottom,
      count: () => null,
      accent: 'bg-slate-100 text-slate-700',
    },
    {
      label: 'Custom Color',
      description: 'Set background and text color of each home page section.',
      path: '/dashboard/custom-color',
      icon: LucidePalette,
      count: () => null,
      accent: 'bg-fuchsia-50 text-fuchsia-700',
    },
    {
      label: 'Banners',
      description: 'Upload and edit the home page slider banners.',
      path: '/dashboard/banner',
      icon: LucideImage,
      count: this.bannerCount,
      accent: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Photo Gallery',
      description: 'Upload and manage gallery photos.',
      path: '/dashboard/photo-gallery',
      icon: LucideImages,
      count: this.photoCount,
      accent: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Video Gallery',
      description: 'Add video links and thumbnails to the gallery.',
      path: '/dashboard/video-gallery',
      icon: LucideVideo,
      count: this.videoCount,
      accent: 'bg-rose-50 text-rose-700',
    },
    {
      label: 'Events',
      description: 'Publish details of upcoming and past events.',
      path: '/dashboard/events',
      icon: LucideCalendarDays,
      count: this.eventCount,
      accent: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Career',
      description: 'Add and edit job openings shown on the Career page.',
      path: '/dashboard/career',
      icon: LucideBriefcase,
      count: this.careerCount,
      accent: 'bg-orange-50 text-orange-700',
    },
    {
      label: 'Contact',
      description: 'Edit phone, email, address and office hours.',
      path: '/dashboard/contact',
      icon: LucidePhone,
      count: () => null,
      accent: 'bg-cyan-50 text-cyan-700',
    },
    {
      label: 'About Us',
      description: 'School introduction, statistics and the headmaster’s message.',
      path: '/dashboard/about',
      icon: LucideInfo,
      count: () => null,
      accent: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Mission & Vision',
      description: 'Edit the mission, vision, core values and goals.',
      path: '/dashboard/mission-vision',
      icon: LucideTarget,
      count: () => null,
      accent: 'bg-teal-50 text-teal-700',
    },
    {
      label: 'Infrastructure',
      description: 'Update building and facility details and photos.',
      path: '/dashboard/infrastructure',
      icon: LucideBuilding2,
      count: () => null,
      accent: 'bg-sky-50 text-sky-700',
    },
    {
      label: 'Curriculum',
      description: 'Class-wise curriculum and assessment guidelines.',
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
      careers: this.careerService.getJobs().pipe(catchError(() => of(null))),
    }).subscribe((res) => {
      this.bannerCount.set(res.banners ? res.banners.length : null);
      this.photoCount.set(res.photos ? res.photos.length : null);
      this.videoCount.set(res.videos ? res.videos.length : null);
      this.eventCount.set(res.events ? res.events.length : null);
      this.careerCount.set(res.careers ? res.careers.length : null);
      this.loadFailed.set(!res.banners && !res.photos && !res.videos && !res.events && !res.careers);
      this.loading.set(false);
      this.cdr.detectChanges();
    });
  }

  totalItems(): number {
    return (
      (this.bannerCount() ?? 0) +
      (this.photoCount() ?? 0) +
      (this.videoCount() ?? 0) +
      (this.eventCount() ?? 0) +
      (this.careerCount() ?? 0)
    );
  }
}