import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface MenuItem {
  label: string;
  path: string;
  exact?: boolean;
}

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayout {
  sidebarOpen = signal(false);

  menuItems: MenuItem[] = [
    { label: 'ওভারভিউ', path: '/dashboard', exact: true },
    { label: 'নোটিশ', path: '/dashboard/notice' },
    { label: 'About Us', path: '/dashboard/about' },
    { label: 'Mission & Vision', path: '/dashboard/mission-vision' },
    { label: 'Infrastructure', path: '/dashboard/infrastructure' },
    { label: 'Curriculum', path: '/dashboard/curriculum' },
    { label: 'রুটিন', path: '/dashboard/routine' },
    { label: 'ইভেন্টস', path: '/dashboard/events' },
    { label: 'সংবাদ ও বিজ্ঞপ্তি', path: '/dashboard/news' },
    { label: 'ডাউনলোড', path: '/dashboard/download' },
    { label: 'শিক্ষক', path: '/dashboard/teacher' },
    { label: 'শিক্ষার্থী', path: '/dashboard/student' },
    { label: 'ফলাফল', path: '/dashboard/result' },
  ];

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }
}