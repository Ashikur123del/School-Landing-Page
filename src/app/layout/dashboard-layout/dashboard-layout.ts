import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  LucideArrowLeft,
  LucideBookOpen,
  LucideBriefcase,
  LucideBuilding2,
  LucideCalendarDays,
  LucideDynamicIcon,
  LucideIconInput,
  LucideImage,
  LucideImages,
  LucideInfo,
  LucideLayoutDashboard,
  LucideMenu,
  LucidePhone,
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
    { label: 'OverView', path: '/dashboard/overview', icon: LucideLayoutDashboard },
    { label: 'Banner', path: '/dashboard/banner', icon: LucideImage },
    { label: 'About Us', path: '/dashboard/about', icon: LucideInfo },
    { label: 'Mission & Vision', path: '/dashboard/mission-vision', icon: LucideTarget },
    { label: 'Infrastructure', path: '/dashboard/infrastructure', icon: LucideBuilding2 },
    { label: 'Curriculum', path: '/dashboard/curriculum', icon: LucideBookOpen },
    { label: 'Events', path: '/dashboard/events', icon: LucideCalendarDays },
    { label: 'Career', path: '/dashboard/career', icon: LucideBriefcase },
    { label: 'Contact', path: '/dashboard/contact', icon: LucidePhone },
    { label: 'Photo Gallery', path: '/dashboard/photo-gallery', icon: LucideImages },
    { label: 'Video Gallery', path: '/dashboard/video-gallery', icon: LucideVideo },

  ];

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }
}