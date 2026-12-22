import { Component, ChangeDetectorRef, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  LucideUsers,
  LucidePresentation,
  LucideBadgeCheck,
  LucideLaptop,
  LucideArrowRight,
  LucideMessageSquareQuote,
  LucideQuote,
  LucideFlag,
  LucideSparkles,
  LucideCheck,
  LucideTarget,
  LucideEye,
  LucideSmartphone,
  LucideMail,
} from '@lucide/angular';
import { PagesService } from '../../services/pages/pages.service';
import { ABOUT_DEFAULT, AboutStat } from '../../services/pages/pages.model';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    RouterLink,
    NgClass,
    LucideUsers,
    LucidePresentation,
    LucideBadgeCheck,
    LucideLaptop,
    LucideArrowRight,
    LucideMessageSquareQuote,
    LucideQuote,
    LucideFlag,
    LucideSparkles,
    LucideCheck,
    LucideTarget,
    LucideEye,
    LucideSmartphone,
    LucideMail,
  ],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage = ABOUT_DEFAULT.bannerImage;
  principalImage = ABOUT_DEFAULT.principal.image;

  stats: AboutStat[] = ABOUT_DEFAULT.stats;

  accents = [
    'bg-blue-100 text-blue-700',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700',
    'bg-indigo-100 text-indigo-700',
    'bg-rose-100 text-rose-700',
    'bg-teal-100 text-teal-700',
  ];

  highlights = ABOUT_DEFAULT.highlights;

  principal = { ...ABOUT_DEFAULT.principal };
  mission = { ...ABOUT_DEFAULT.mission };
  vision = { ...ABOUT_DEFAULT.vision };

  ngOnInit(): void {
    this.pagesService
      .getAbout()
      .pipe(catchError(() => of(null)))
      .subscribe((data) => {
        if (!data) return;

        if (data.bannerImage) this.bannerImage = data.bannerImage;
        if (Array.isArray(data.stats) && data.stats.length) {
          this.stats = data.stats.map((stat, i) => ({
            ...ABOUT_DEFAULT.stats[i % ABOUT_DEFAULT.stats.length],
            ...stat,
          }));
        }
        if (Array.isArray(data.highlights)) this.highlights = data.highlights;
        if (data.principal) this.principal = { ...ABOUT_DEFAULT.principal, ...data.principal };
        if (data.mission) this.mission = { ...ABOUT_DEFAULT.mission, ...data.mission };
        if (data.vision) this.vision = { ...ABOUT_DEFAULT.vision, ...data.vision };
        this.principalImage = this.principal.image;

        this.cdr.detectChanges();
      });
  }
}
