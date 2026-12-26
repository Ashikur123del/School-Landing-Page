import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  LucideArrowLeft,
  LucideBookOpen,
  LucideBuilding2,
  LucideCalendarDays,
  LucideDynamicIcon,
  LucideIconInput,
  LucideImage,
  LucideImages,
  LucideInfo,
  LucideLayoutDashboard,
  LucideMenu,
  LucideTarget,
  LucideVideo,
  LucideX,
} from '@lucide/angular';

interface MenuItem {
  label: string;
  path: string;
  icon: LucideIconInput;
  exact?: boolean;
}

@Component({
  selector: 'app-dashboard-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    LucideDynamicIcon,
    LucideArrowLeft,
    LucideMenu,
    LucideX,
  ],
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayout {
  sidebarOpen = signal(false);
  readonly dashboardIcon = LucideLayoutDashboard;

  menuItems: MenuItem[] = [
    { label: 'ওভারভিউ', path: '/dashboard/overview', icon: LucideLayoutDashboard },
    { label: 'ব্যানার', path: '/dashboard/banner', icon: LucideImage },
    { label: 'ফটো গ্যালারি', path: '/dashboard/photo-gallery', icon: LucideImages },
    { label: 'ভিডিও গ্যালারি', path: '/dashboard/video-gallery', icon: LucideVideo },
    { label: 'About Us', path: '/dashboard/about', icon: LucideInfo },
    { label: 'Mission & Vision', path: '/dashboard/mission-vision', icon: LucideTarget },
    { label: 'Infrastructure', path: '/dashboard/infrastructure', icon: LucideBuilding2 },
    { label: 'Curriculum', path: '/dashboard/curriculum', icon: LucideBookOpen },
    { label: 'ইভেন্টস', path: '/dashboard/events', icon: LucideCalendarDays },
  ];

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }
}