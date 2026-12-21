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


export const routes: Routes = [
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
  { path: 'news', component: News }
];

