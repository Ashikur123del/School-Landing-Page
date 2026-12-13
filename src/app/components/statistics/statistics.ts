import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-statistics',
    standalone: true, 
  imports: [CommonModule],
  templateUrl: './statistics.html',
})
export class Statistics implements OnInit {

  classData = [
    { label: 'Old Ten', value: 5, current: 0 },
    { label: 'Six', value: 46, current: 0 },
    { label: 'Seven', value: 80, current: 0 },
    { label: 'Eight', value: 107, current: 0 },
    { label: 'Nine', value: 100, current: 0 },
    { label: 'Ten', value: 97, current: 0 },
  ];

  ngOnInit(): void {
    this.animateCounters();
  }

  animateCounters() {
    const speed = 20;

    this.classData.forEach(item => {
      const increment = Math.ceil(item.value / 100);

      const interval = setInterval(() => {
        if (item.current < item.value) {
          item.current += increment;
        } else {
          item.current = item.value;
          clearInterval(interval);
        }
      }, speed);
    });
  }
}
