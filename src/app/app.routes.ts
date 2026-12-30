import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { MissionVision } from './pages/mission-vision/mission-vision';
import { Infrastructure } from './pages/infrastructure/infrastructure';
import { Curriculum } from './pages/curriculum/curriculum';
import { PhotoGallery } from './pages/photo-gallery/photo-gallery';
import { VideoGallery } from './pages/video-gallery/video-gallery';
import { Teacher } from './pages/teacher/teacher';
import { Studentinfo } from './pages/studentinfo/studentinfo';
import { ResultInfo } from './pages/result-info/result-info';
import { Career } from './pages/career/career';
import { Notice } from './pages/notice/notice';
import { Routine } from './pages/routine/routine';
import { Events } from './pages/events/events';
import { News } from './pages/news/news';
import { Download } from './pages/download/download';

export const routes: Routes = [
  // ১. পাবলিক ওয়েবসাইট (Navbar + Footer সহ)
  {
    path: '',
    loadComponent: () =>
      import('./layout/public-layout/public-layout').then((m) => m.PublicLayout),
    children: [
      { path: '', component: Home },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
      { path: 'mission-vision', component: MissionVision },
      { path: 'infrastructure', component: Infrastructure },
      { path: 'curriculum', component: Curriculum },
      { path: 'photo-gallery', component: PhotoGallery },
      { path: 'video-gallery', component: VideoGallery },
      { path: 'teacher', component: Teacher },
      { path: 'student', component: Studentinfo },
      { path: 'result', component: ResultInfo },
      { path: 'career', component: Career },
      { path: 'notice', component: Notice },
      { path: 'routine', component: Routine },
      { path: 'events', component: Events },
      { path: 'news', component: News },
      { path: 'download', component: Download },
    ],
  },

  // ২. ড্যাশবোর্ড (Sidebar স্থায়ী থাকবে, শুধু মাঝের <router-outlet /> বদলাবে)
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./layout/dashboard-layout/dashboard-layout').then((m) => m.DashboardLayout),
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      {
        path: 'overview',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-home/dashboard-home').then((m) => m.DashboardHome),
      },
      { path: 'home-page', redirectTo: 'custom-color', pathMatch: 'full' },
      {
        path: 'home-section/:key',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-home-section/dashboard-home-section').then(
            (m) => m.DashboardHomeSection
          ),
      },
      {
        path: 'custom-color',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-custom-color/dashboard-custom-color').then(
            (m) => m.DashboardCustomColor
          ),
      },
      {
        path: 'banner',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-banner/dashboard-banner').then((m) => m.DashboardBanner),
      },
      {
        path: 'photo-gallery',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-photo-gallery/dashboard-photo-gallery').then(
            (m) => m.DashboardPhotoGallery
          ),
      },
      {
        path: 'video-gallery',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-video-gallery/dashboard-video-gallery').then(
            (m) => m.DashboardVideoGallery
          ),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-about/dashboard-about').then((m) => m.DashboardAbout),
      },
      {
        path: 'mission-vision',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-mission-vision/dashboard-mission-vision').then(
            (m) => m.DashboardMissionVision
          ),
      },
      {
        path: 'infrastructure',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-infrastructure/dashboard-infrastructure').then(
            (m) => m.DashboardInfrastructure
          ),
      },
      {
        path: 'curriculum',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-curriculum/dashboard-curriculum').then(
            (m) => m.DashboardCurriculum
          ),
      },
      {
        path: 'career',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-career/dashboard-career').then(
            (m) => m.DashboardCareer
          ),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-contact/dashboard-contact').then((m) => m.DashboardContact),
      },
      // {
      //   path: 'footer',
      //   loadComponent: () =>
      //     import('./pages/dashboard/dashboard-footer/dashboard-footer').then((m) => m.DashboardFooter),
      // },
      // { path: 'routine', component: Routine },
      {
        path: 'events',
        loadComponent: () =>
          import('./pages/dashboard/dashboard-events/dashboard-events').then(
            (m) => m.DashboardEvents
          ),
      },
      // { path: 'news', component: News },
      // { path: 'download', component: Download },
      // { path: 'teacher', component: Teacher },
      // { path: 'student', component: Studentinfo },
      // { path: 'result', component: ResultInfo },
    ],
  },

  // অজানা রাউট হলে হোমে রিডাইরেক্ট
  { path: '**', redirectTo: '' },
];