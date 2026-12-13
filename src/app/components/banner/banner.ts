import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-banner',
  imports: [],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class Banner implements AfterViewInit, OnDestroy {
  private isBrowser: boolean;

  index = 0;
  totalSlides = 3;
  autoPlayInterval: ReturnType<typeof setInterval> | null = null;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.updateSlider();
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.clearAutoPlay();
  }

  private startAutoPlay() {
    if (!this.isBrowser) return;
    this.clearAutoPlay();
    this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
  }

  private clearAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  updateSlider() {
    if (!this.isBrowser) return;

    const slider = document.getElementById('slider') as HTMLElement | null;
    if (!slider) return;

    slider.style.transform = `translateX(-${this.index * 100}%)`;

    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
      (dot as HTMLElement).style.opacity = i === this.index ? '1' : '0.5';
    });
  }

  nextSlide() {
    this.index = (this.index + 1) % this.totalSlides;
    this.updateSlider();
  }

  prevSlide() {
    this.index = (this.index - 1 + this.totalSlides) % this.totalSlides;
    this.updateSlider();
  }

  goToSlide(n: number) {
    this.index = n;
    this.updateSlider();
  }

  pauseAutoPlay() {
    this.clearAutoPlay();
  }

  resumeAutoPlay() {
    this.startAutoPlay();
  }
}