import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event',
    standalone: true, 
  imports: [CommonModule],
  templateUrl: './event.html',
})
export class Event implements OnInit, OnDestroy {

  eventDate = new Date('2026-02-01T10:00:00');
  timer: any;

  time = {
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  };

  ngOnInit(): void {
    this.startTimer();
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  startTimer() {
    this.timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = this.eventDate.getTime() - now;

      if (diff <= 0) {
        clearInterval(this.timer);
        return;
      }

      this.time.days = this.format(diff / (1000 * 60 * 60 * 24));
      this.time.hours = this.format((diff / (1000 * 60 * 60)) % 24);
      this.time.minutes = this.format((diff / (1000 * 60)) % 60);
      this.time.seconds = this.format((diff / 1000) % 60);
    }, 1000);
  }

  format(value: number): string {
    const v = Math.floor(value);
    return v < 10 ? '0' + v : v.toString();
  }
}
