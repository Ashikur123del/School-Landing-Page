import { Component, AfterViewInit, ElementRef, ViewChild, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter.html',
  styleUrls: ['./counter.css']
})
export class Counter implements AfterViewInit {
  private isBrowser: boolean;

  @ViewChild('statsSection') statsSection?: ElementRef<HTMLDivElement>;

  counters = {
    founded: 0,
    campus: 0,
    staff: 0,
    students: 0
  };

  private targets = {
    founded: 1971,
    campus: 3,
    staff: 300,
    students: 8000
  };

  private animated = false;
  private duration = 2500; // total animation duration in ms

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (!this.isBrowser) return;
    this.checkScroll();
  }

  private checkScroll(): void {
    if (!this.isBrowser || this.animated) return;

    const el = this.statsSection?.nativeElement;
    if (!el || typeof el.getBoundingClientRect !== 'function') return;

    const rect = el.getBoundingClientRect();
    const triggerPoint = window.innerHeight * 0.8; // section enters viewport

    if (rect.top <= triggerPoint) {
      this.startCounting();
      this.animated = true;
    }
  }

  private startCounting(): void {
    if (!this.isBrowser) return;

    (Object.keys(this.counters) as Array<keyof typeof this.counters>).forEach((key) => {
      this.animateCounter(key, this.targets[key]);
    });
  }

  private animateCounter(key: keyof typeof this.counters, target: number): void {
    if (!this.isBrowser) return;

    const start = performance.now();
    const duration = this.duration;

    const step = (timestamp: number) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      this.counters[key] = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this.counters[key] = target;
      }
    };

    requestAnimationFrame(step);
  }
}