import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LucideArrowDown, LucideArrowUp, LucideDynamicIcon, LucideRotateCcw } from '@lucide/angular';
import { ImageUpload } from '../../../components/image-upload/image-upload';
import { HomePageService } from '../../../services/home-page/home-page.service';
import {
  HOME_PAGE_DEFAULT,
  HOME_SECTIONS_DEFAULT,
  HomePageData,
  HomeSectionKey,
  cloneHomePageData,
} from '../../../services/home-page/home-page.model';

@Component({
  selector: 'app-dashboard-home-section',
  imports: [FormsModule, LucideDynamicIcon, ImageUpload],
  templateUrl: './dashboard-home-section.html',
})
export class DashboardHomeSection implements OnInit {
  private homePageService = inject(HomePageService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  key: HomeSectionKey = 'counter';
  label = signal('');
  form: HomePageData = cloneHomePageData(HOME_PAGE_DEFAULT);

  readonly resetIcon = LucideRotateCcw;
  readonly upIcon = LucideArrowUp;
  readonly downIcon = LucideArrowDown;

  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const raw = params.get('key') as HomeSectionKey | null;
      this.key = raw && HOME_SECTIONS_DEFAULT.some((s) => s.key === raw) ? raw : 'counter';
      this.label.set(HOME_SECTIONS_DEFAULT.find((s) => s.key === this.key)?.label ?? '');
      this.loadForm();
      this.errorMessage.set('');
      this.successMessage.set('');
    });
  }

  private loadForm(): void {
    const local = this.homePageService.readLocal();
    this.form = cloneHomePageData(local ?? this.homePageService.data());
  }

  resetToDefault(): void {
    if (typeof window !== 'undefined' && !window.confirm('Reset this section to default content?')) {
      return;
    }
    const current = this.form.content as unknown as Record<string, unknown>;
    const defaults = HOME_PAGE_DEFAULT.content as unknown as Record<string, unknown>;
    if (this.key in defaults) {
      current[this.key] = JSON.parse(JSON.stringify(defaults[this.key]));
    }
    this.errorMessage.set('');
    this.successMessage.set('Defaults loaded. Click Save to apply.');
  }

  canMoveUp(): boolean {
    return this.currentIndex() > 0;
  }

  canMoveDown(): boolean {
    const index = this.currentIndex();
    return index >= 0 && index < this.form.sections.length - 1;
  }

  moveUp(): void {
    this.move(-1);
  }

  moveDown(): void {
    this.move(1);
  }

  private currentIndex(): number {
    const sections = [...this.form.sections].sort((a, b) => a.order - b.order);
    return sections.findIndex((s) => s.key === this.key);
  }

  private move(direction: -1 | 1): void {
    if (this.saving()) return;
    const sections = [...this.form.sections].sort((a, b) => a.order - b.order);
    const index = sections.findIndex((s) => s.key === this.key);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= sections.length) return;
    [sections[index], sections[target]] = [sections[target], sections[index]];
    sections.forEach((section, i) => {
      section.order = i + 1;
    });
    this.form.sections = sections;
    this.save();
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
          result.syncedWithBackend
            ? `${this.label()} saved.`
            : 'Saved on this device. The backend is not connected yet, so the home page uses this saved data.'
        );
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving.set(false);
        this.errorMessage.set('Could not save this section.');
        this.cdr.detectChanges();
      },
    });
  }

  // ---- list helpers ----
  addSpeachCard(): void {
    this.form.content.speach.cards.push({ image: '', name: '', role: '', title: '', text: '', signature: '' });
  }
  removeSpeachCard(index: number): void {
    this.form.content.speach.cards.splice(index, 1);
  }

  addCornerItem(): void {
    this.form.content.corner.items.push({ title: '', image: '', link: '#', iconBg: 'bg-yellow-400' });
  }
  removeCornerItem(index: number): void {
    this.form.content.corner.items.splice(index, 1);
  }

  addTeacher(): void {
    this.form.content.ourteacher.teachers.push({ name: '', role: '', image: '' });
  }
  removeTeacher(index: number): void {
    this.form.content.ourteacher.teachers.splice(index, 1);
  }

  addMember(): void {
    this.form.content.management.members.push({ name: '', role: '', contact: '', image: '' });
  }
  removeMember(index: number): void {
    this.form.content.management.members.splice(index, 1);
  }

  addClass(): void {
    this.form.content.statistics.classes.push({ label: '', value: 0 });
  }
  removeClass(index: number): void {
    this.form.content.statistics.classes.splice(index, 1);
  }

  addProgram(): void {
    this.form.content.program.items.push({ title: '', image: '', points: [] });
  }
  removeProgram(index: number): void {
    this.form.content.program.items.splice(index, 1);
  }
  addPoint(itemIndex: number): void {
    this.form.content.program.items[itemIndex]?.points.push('');
  }
  removePoint(itemIndex: number, pointIndex: number): void {
    this.form.content.program.items[itemIndex]?.points.splice(pointIndex, 1);
  }

  addOnlineClass(): void {
    this.form.content.onlineclass.classes.push({ title: '', image: '' });
  }
  removeOnlineClass(index: number): void {
    this.form.content.onlineclass.classes.splice(index, 1);
  }

  addReview(): void {
    this.form.content.review.reviews.push({ name: '', role: '', text: '', image: '', highlight: false });
  }
  removeReview(index: number): void {
    this.form.content.review.reviews.splice(index, 1);
  }
}
