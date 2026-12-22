import { Component, ChangeDetectorRef, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { PagesService } from '../../services/pages/pages.service';
import {
  AcademicProgram,
  CURRICULUM_DEFAULT,
  CurriculumStage,
  PageStatItem,
} from '../../services/pages/pages.model';

export type { AcademicProgram, CurriculumStage };

@Component({
  selector: 'app-curriculum',
  imports: [RouterLink],
  templateUrl: './curriculum.html',
  styleUrl: './curriculum.css',
})
export class Curriculum implements OnInit {
  private pagesService = inject(PagesService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage = CURRICULUM_DEFAULT.bannerImage;

  selectedStage = signal<CurriculumStage>('all');

  filterTabs: { key: CurriculumStage; label: string }[] = [
    { key: 'all', label: 'সকল স্তর (All)' },
    { key: 'primary-junior', label: 'প্রাথমিক ও জুনিয়র' },
    { key: 'secondary', label: 'মাধ্যমিক (SSC)' },
    { key: 'higher-secondary', label: 'উচ্চ মাধ্যমিক (HSC)' },
  ];

  stats: PageStatItem[] = CURRICULUM_DEFAULT.stats;

  programs: AcademicProgram[] = CURRICULUM_DEFAULT.programs;

  filteredPrograms = computed(() => {
    const current = this.selectedStage();
    if (current === 'all') {
      return this.programs;
    }
    return this.programs.filter((item) => item.stage === current);
  });

  assessmentGuidelines = CURRICULUM_DEFAULT.assessmentGuidelines;

  selectStage(stage: CurriculumStage): void {
    this.selectedStage.set(stage);
  }

  ngOnInit(): void {
    this.pagesService
      .getCurriculum()
      .pipe(catchError(() => of(null)))
      .subscribe((data) => {
        if (!data) return;

        if (data.bannerImage) this.bannerImage = data.bannerImage;
        if (Array.isArray(data.stats) && data.stats.length) {
          this.stats = data.stats.map((stat, i) => ({
            ...CURRICULUM_DEFAULT.stats[i % CURRICULUM_DEFAULT.stats.length],
            ...stat,
          }));
        }
        if (Array.isArray(data.programs) && data.programs.length) {
          this.programs = data.programs.map((program, i) => ({
            ...CURRICULUM_DEFAULT.programs[i % CURRICULUM_DEFAULT.programs.length],
            ...program,
          }));
        }
        if (Array.isArray(data.assessmentGuidelines)) {
          this.assessmentGuidelines = data.assessmentGuidelines;
        }

        this.cdr.detectChanges();
      });
  }
}
