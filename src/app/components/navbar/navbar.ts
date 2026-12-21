import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { GoogleTranslateService, TranslateLang } from '../../../utils/google-translate.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private translator = inject(GoogleTranslateService);
  private platformId = inject(PLATFORM_ID);
  private destroyRef = inject(DestroyRef);

  mobileMenuOpen = signal(false);
  activeMobileDropdown = signal<string | null>(null);
  currentLang = signal<TranslateLang>('bn');
  isScrolled = signal(false);
  scrollProgress = signal(0);

  private readonly scrollThreshold = 250;

  constructor() {
    afterNextRender(() => {
      this.currentLang.set(this.translator.getCurrentLanguage());

      if (!isPlatformBrowser(this.platformId)) return;

      const onScroll = () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        this.isScrolled.set(scrollY >= this.scrollThreshold);
        this.scrollProgress.set(
          docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollY / docHeight) * 100))) : 0
        );
      };

      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
    if (!this.mobileMenuOpen()) {
      this.activeMobileDropdown.set(null);
    }
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
    this.activeMobileDropdown.set(null);
  }

  toggleMobileDropdown(name: string): void {
    this.activeMobileDropdown.update((current) => (current === name ? null : name));
  }

  switchLang(lang: TranslateLang): void {
    this.currentLang.set(lang);
    this.translator.setLanguage(lang);
  }
}