import { Component, ChangeDetectorRef, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { PagesService } from '../../services/pages/pages.service';
import {
  FacilityItem,
  INFRASTRUCTURE_DEFAULT,
  PageStatItem,
} from '../../services/pages/pages.model';

export type { FacilityItem };

@Component({
  selector: 'app-infrastructure',
  imports: [RouterLink],
  templateUrl: './infrastructure.html',
  styleUrl: './infrastructure.css',
})
export class Infrastructure implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage = INFRASTRUCTURE_DEFAULT.bannerImage;

  stats: PageStatItem[] = INFRASTRUCTURE_DEFAULT.stats;

  facilities: FacilityItem[] = INFRASTRUCTURE_DEFAULT.facilities;

  safetyPoints = INFRASTRUCTURE_DEFAULT.safetyPoints;

  ngOnInit(): void {
    this.pagesService
      .getInfrastructure()
      .pipe(catchError(() => of(null)))
      .subscribe((data) => {
        if (!data) return;

        if (data.bannerImage) this.bannerImage = data.bannerImage;
        if (Array.isArray(data.stats) && data.stats.length) {
          this.stats = data.stats.map((stat, i) => ({
            ...INFRASTRUCTURE_DEFAULT.stats[i % INFRASTRUCTURE_DEFAULT.stats.length],
            ...stat,
          }));
        }
        if (Array.isArray(data.facilities)) {
          this.facilities = data.facilities.map((item, i) => ({
            ...INFRASTRUCTURE_DEFAULT.facilities[
              i % INFRASTRUCTURE_DEFAULT.facilities.length
            ],
            ...item,
          }));
        }
        if (Array.isArray(data.safetyPoints)) this.safetyPoints = data.safetyPoints;

        this.cdr.detectChanges();
      });
  }
}
