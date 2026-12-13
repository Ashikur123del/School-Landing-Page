import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hajira',
  templateUrl: './hajira.html',
})
export class Hajira implements OnInit {

  stats = {
    total: 0,
    present: 0,
    absent: 0,
  };

  targets = {
    total: 500,
    present: 450,
    absent: 50,
  };

  ngOnInit(): void {
    this.animateCounters();
  }

  animateCounters() {
    const duration = 1500; // ms
    const frameRate = 16; // ~60fps

    Object.keys(this.targets).forEach((key) => {
      const target = this.targets[key as keyof typeof this.targets];
      const increment = Math.ceil(target / (duration / frameRate));

      const interval = setInterval(() => {
        if (this.stats[key as keyof typeof this.stats] < target) {
          this.stats[key as keyof typeof this.stats] += increment;
        } else {
          this.stats[key as keyof typeof this.stats] = target;
          clearInterval(interval);
        }
      }, frameRate);
    });
  }
}
