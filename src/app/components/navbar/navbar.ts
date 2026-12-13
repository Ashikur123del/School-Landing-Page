import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  mobileMenuOpen = signal(false);
  activeMobileDropdown = signal<string | null>(null);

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
}