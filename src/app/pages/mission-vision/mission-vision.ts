import { Component, ChangeDetectorRef, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  LucideTarget,
  LucideEye,
  LucideCheck,
  LucideArrowRight,
  LucideFlag,
  LucideSparkles,
  LucideHeart,
  LucideShieldCheck,
  LucideLightbulb,
  LucideUsers,
  LucideAward,
  LucideLaptop,
  LucideCompass,
  LucideGraduationCap,
  LucideDynamicIcon,
} from '@lucide/angular';
import { PagesService } from '../../services/pages/pages.service';
import { MISSION_VISION_DEFAULT } from '../../services/pages/pages.model';

interface ValueItem {
  title: string;
  description: string;
  icon: any;
  color: string;
}

@Component({
  selector: 'app-mission-vision',
  standalone: true,
  imports: [RouterLink, LucideDynamicIcon],
  templateUrl: './mission-vision.html',
  styleUrl: './mission-vision.css',
})
export class MissionVision implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage = MISSION_VISION_DEFAULT.bannerImage;

  icons = {
    Target: LucideTarget,
    Eye: LucideEye,
    Check: LucideCheck,
    ArrowRight: LucideArrowRight,
    Flag: LucideFlag,
    Sparkles: LucideSparkles,
    Compass: LucideCompass,
    GraduationCap: LucideGraduationCap,
  };

  private valueIcons: any[] = [
    LucideShieldCheck,
    LucideAward,
    LucideLightbulb,
    LucideUsers,
    LucideHeart,
    LucideLaptop,
  ];

  mission = { ...MISSION_VISION_DEFAULT.mission, points: [...MISSION_VISION_DEFAULT.mission.points] };

  vision = { ...MISSION_VISION_DEFAULT.vision, points: [...MISSION_VISION_DEFAULT.vision.points] };

  values: ValueItem[] = MISSION_VISION_DEFAULT.values.map((value, i) => ({
    ...value,
    icon: this.valueIcons[i % this.valueIcons.length],
  }));

  goals = MISSION_VISION_DEFAULT.goals.map((goal) => ({ ...goal }));

  goalColors = [
    'bg-blue-600',
    'bg-emerald-600',
    'bg-amber-500',
    'bg-indigo-600',
    'bg-rose-500',
  ];

  ngOnInit(): void {
    this.pagesService
      .getMissionVision()
      .pipe(catchError(() => of(null)))
      .subscribe((data) => {
        if (!data) return;

        if (data.bannerImage) this.bannerImage = data.bannerImage;
        if (data.mission) {
          this.mission = {
            ...MISSION_VISION_DEFAULT.mission,
            ...data.mission,
            points: data.mission.points ?? MISSION_VISION_DEFAULT.mission.points,
          };
        }
        if (data.vision) {
          this.vision = {
            ...MISSION_VISION_DEFAULT.vision,
            ...data.vision,
            points: data.vision.points ?? MISSION_VISION_DEFAULT.vision.points,
          };
        }
        if (Array.isArray(data.values)) {
          this.values = data.values.map((value, i) => ({
            color:
              value.color ||
              MISSION_VISION_DEFAULT.values[i % MISSION_VISION_DEFAULT.values.length].color,
            title: value.title,
            description: value.description,
            icon: this.valueIcons[i % this.valueIcons.length],
          }));
        }
        if (Array.isArray(data.goals)) {
          this.goals = data.goals.map((goal) => ({ ...goal }));
        }

        this.cdr.detectChanges();
      });
  }
}
