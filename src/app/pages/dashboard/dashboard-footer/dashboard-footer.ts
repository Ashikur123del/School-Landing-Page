import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideDynamicIcon, LucideRotateCcw } from '@lucide/angular';
import { ImageUpload } from '../../../components/image-upload/image-upload';
import { FooterService } from '../../../services/footer/footer.service';
import {
  FOOTER_DEFAULT,
  FooterContent,
  cloneFooterContent,
} from '../../../services/footer/footer.model';

@Component({
  selector: 'app-dashboard-footer',
  imports: [FormsModule, LucideDynamicIcon, ImageUpload],
  templateUrl: './dashboard-footer.html',
})
export class DashboardFooter implements OnInit {
  private footerService = inject(FooterService);
  private cdr = inject(ChangeDetectorRef);

  form: FooterContent = cloneFooterContent(FOOTER_DEFAULT);

  readonly resetIcon = LucideRotateCcw;

  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit(): void {
    this.loadForm();
  }

  private loadForm(): void {
    this.form = cloneFooterContent(this.footerService.readLocal() ?? this.footerService.data());
  }

  resetToDefault(): void {
    if (typeof window !== 'undefined' && !window.confirm('Reset the footer to default content?')) {
      return;
    }
    this.form = cloneFooterContent(FOOTER_DEFAULT);
    this.errorMessage.set('');
    this.successMessage.set('Defaults loaded. Click Save to apply.');
  }

  save(): void {
    if (this.saving()) return;

    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.footerService.save(this.form).subscribe({
      next: (result) => {
        this.saving.set(false);
        this.form = cloneFooterContent(this.footerService.data());
        this.successMessage.set(
          result.syncedWithBackend
            ? 'Footer saved.'
            : 'Saved on this device. The backend is not connected yet, so the website uses this saved footer.'
        );
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving.set(false);
        this.errorMessage.set('Could not save the footer.');
        this.cdr.detectChanges();
      },
    });
  }

  addSocial(): void {
    this.form.socials.push({ icon: 'fa-link', link: '#', bg: 'bg-blue-800' });
  }
  removeSocial(index: number): void {
    this.form.socials.splice(index, 1);
  }

  addColumn(): void {
    this.form.columns.push({ title: 'New Column', links: [{ label: 'New Link', link: '#' }] });
  }
  removeColumn(index: number): void {
    this.form.columns.splice(index, 1);
  }

  addLink(columnIndex: number): void {
    this.form.columns[columnIndex]?.links.push({ label: 'New Link', link: '#' });
  }
  removeLink(columnIndex: number, linkIndex: number): void {
    this.form.columns[columnIndex]?.links.splice(linkIndex, 1);
  }
}
