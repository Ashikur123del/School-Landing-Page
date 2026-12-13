
import {
  Component,
  HostListener,
  OnInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
} from '@angular/core';

import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review.html',
})
export class Review implements OnInit, OnDestroy {

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  reviews = [
    {
      name: 'Sam Billings',
      role: 'Business',
      text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
      image: 'https://i.pravatar.cc/150?u=sam',
      highlight: false,
    },
    {
      name: 'Daniel Bryan',
      role: 'Illustrator',
      text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
      image: 'https://i.pravatar.cc/150?u=daniel',
      highlight: true,
    },
    {
      name: 'David Ralaway',
      role: 'Business',
      text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
      image: 'https://i.pravatar.cc/150?u=david',
      highlight: false,
    },
    {
      name: 'Jane Doe',
      role: 'CEO',
      text: 'Proin sagittis elementum odio, sed blandit sapien mattis sed.',
      image: 'https://i.pravatar.cc/150?u=jane',
      highlight: false,
    },
  ];

  currentIndex = 0;
  transform = 'translateX(0%)';
  intervalId: ReturnType<typeof setInterval> | undefined;

  get dots() {
    return new Array(this.reviews.length);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    this.updateTransform();

    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide(): void {
    const maxIndex = this.isMobile()
      ? this.reviews.length - 1
      : this.reviews.length - 3;

    this.currentIndex =
      this.currentIndex + 1 > maxIndex
        ? 0
        : this.currentIndex + 1;

    this.updateTransform();
  }

  prevSlide(): void {
    this.currentIndex =
      this.currentIndex === 0
        ? this.reviews.length - 1
        : this.currentIndex - 1;

    this.updateTransform();
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
    this.updateTransform();
  }

  updateTransform(): void {
    if (!this.isBrowser) return;

    const move = this.isMobile() ? 100 : 33.33;

    this.transform = `translateX(-${this.currentIndex * move}%)`;
  }

  isMobile(): boolean {
    if (!this.isBrowser) return false;

    return window.innerWidth < 768;
  }

  @HostListener('window:resize')
  onResize(): void {
    if (!this.isBrowser) return;

    this.updateTransform();
  }
}
