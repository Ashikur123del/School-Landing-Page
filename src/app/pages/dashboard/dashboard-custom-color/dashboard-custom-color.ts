import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideDynamicIcon, LucideRotateCcw } from '@lucide/angular';
import { HomePageService } from '../../../services/home-page/home-page.service';
import {
  HOME_PAGE_DEFAULT,
  HomePageData,
  HomeSectionSetting,
  cloneHomePageData,
} from '../../../services/home-page/home-page.model';

@Component({
  selector: 'app-dashboard-custom-color',
  imports: [FormsModule, LucideDynamicIcon],
  templateUrl: './dashboard-custom-color.html',
})
export class DashboardCustomColor implements OnInit {

  private homePageService = inject(HomePageService);
  private cdr = inject(ChangeDetectorRef);

  form: HomePageData = cloneHomePageData(HOME_PAGE_DEFAULT);

  readonly resetIcon = LucideRotateCcw;

  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit(): void {
    const local = this.homePageService.readLocal();
    this.form = cloneHomePageData(local ?? this.homePageService.data());
  }

  clearColor(section: HomeSectionSetting, field: 'backgroundColor' | 'textColor'): void {
    section[field] = '';
  }

  resetToDefault(): void {
    if (typeof window !== 'undefined' && !window.confirm('Reset all section colors to default?')) {
      return;
    }
    this.form.sections.forEach((section) => {
      section.backgroundColor = '';
      section.textColor = '';
    });
    this.errorMessage.set('');
    this.successMessage.set('Colors cleared. Click Save to apply.');
  }

  save(): void {
    if (this.saving()) return;

    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.homePageService.save(this.form).subscribe({
      next: (result) => {
        this.saving.set(false);
        this.form = cloneHomePageData(this.homePageService.data());
        this.successMessage.set(
          result.syncedWithBackend ? 'Colors saved.' : 'Colors saved on this device. The backend is not connected yet.'
        );
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving.set(false);
        this.errorMessage.set('Could not save the colors.');
        this.cdr.detectChanges();
      },
    });
  }
}
