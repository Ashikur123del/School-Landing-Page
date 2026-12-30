import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  LucideArrowLeft,
  LucideBarChart3,
  LucideBookOpen,
  LucideBriefcase,
  LucideBuilding2,
  LucideCalendarClock,
  LucideCalendarDays,
  LucideClapperboard,
  LucideClipboardCheck,
  LucideDynamicIcon,
  LucideGraduationCap,
  LucideHash,
  LucideIconInput,
  LucideImage,
  LucideImages,
  LucideInfo,
  LucideLayoutDashboard,
  LucideLayoutGrid,
  LucideMenu,
  LucideMessageSquareQuote,
  LucideMonitorPlay,
  LucidePalette,
  LucidePanelBottom,
  LucidePhone,
  LucidePlayCircle,
  LucideStar,
  LucideTarget,
  LucideThumbsUp,
  LucideUserCog,
  LucideVideo,
  LucideX,
} from '@lucide/angular';

interface MenuItem {
  label: string;
  path: string;
  icon: LucideIconInput;
  group?: string;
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
    { label: 'Banner Slider', path: '/dashboard/banner', icon: LucideImage, group: 'Home Page Sections' },
    { label: 'School in Numbers', path: '/dashboard/home-section/counter', icon: LucideHash, group: 'Home Page Sections' },
    { label: 'How To Use / Tutorial', path: '/dashboard/home-section/tutorial', icon: LucidePlayCircle, group: 'Home Page Sections' },
    { label: 'Management Speech', path: '/dashboard/home-section/speach', icon: LucideMessageSquareQuote, group: 'Home Page Sections' },
    { label: 'Educational Corner', path: '/dashboard/home-section/corner', icon: LucideLayoutGrid, group: 'Home Page Sections' },
    { label: 'Our Teacher', path: '/dashboard/home-section/ourteacher', icon: LucideGraduationCap, group: 'Home Page Sections' },
    { label: 'Managing Committee', path: '/dashboard/home-section/management', icon: LucideUserCog, group: 'Home Page Sections' },
    { label: 'Academy History', path: '/dashboard/home-section/history', icon: LucideBookOpen, group: 'Home Page Sections' },
    { label: 'Class wise Students', path: '/dashboard/home-section/statistics', icon: LucideBarChart3, group: 'Home Page Sections' },
    { label: 'Photo Gallery', path: '/dashboard/photo-gallery', icon: LucideImages, group: 'Home Page Sections' },
    { label: 'Video Gallery', path: '/dashboard/video-gallery', icon: LucideVideo, group: 'Home Page Sections' },
    { label: 'Total Attendance', path: '/dashboard/home-section/hajira', icon: LucideClipboardCheck, group: 'Home Page Sections' },
    { label: 'Upcoming Programs', path: '/dashboard/home-section/program', icon: LucideCalendarClock, group: 'Home Page Sections' },
    { label: 'Follow Us', path: '/dashboard/home-section/follow', icon: LucideThumbsUp, group: 'Home Page Sections' },
    { label: 'Events', path: '/dashboard/events', icon: LucideCalendarDays, group: 'Home Page Sections' },
    { label: 'Online Class', path: '/dashboard/home-section/onlineclass', icon: LucideMonitorPlay, group: 'Home Page Sections' },
    { label: 'Festival', path: '/dashboard/home-section/fastival', icon: LucideClapperboard, group: 'Home Page Sections' },
    { label: 'Reviews', path: '/dashboard/home-section/review', icon: LucideStar, group: 'Home Page Sections' },
    { label: 'Custom Color', path: '/dashboard/custom-color', icon: LucidePalette, group: 'Customize' },
    { label: 'About Us', path: '/dashboard/about', icon: LucideInfo, group: 'Site Pages' },
    { label: 'Mission & Vision', path: '/dashboard/mission-vision', icon: LucideTarget, group: 'Site Pages' },
    { label: 'Infrastructure', path: '/dashboard/infrastructure', icon: LucideBuilding2, group: 'Site Pages' },
    { label: 'Curriculum', path: '/dashboard/curriculum', icon: LucideBookOpen, group: 'Site Pages' },
    { label: 'Career', path: '/dashboard/career', icon: LucideBriefcase, group: 'Site Pages' },
    { label: 'Contact', path: '/dashboard/contact', icon: LucidePhone, group: 'Site Pages' },
    { label: 'Footer', path: '/dashboard/footer', icon: LucidePanelBottom, group: 'Site Pages' },
  ];

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }
}