import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import {
  AboutContent,
  CurriculumContent,
  InfrastructureContent,
  MissionVisionContent,
} from './pages.model';

@Injectable({
  providedIn: 'root',
})
export class PagesService extends ApiService {
  getAbout(): Observable<AboutContent> {
    return this.get<AboutContent>(API_ENDPOINTS.ABOUT);
  }

  updateAbout(data: AboutContent): Observable<AboutContent> {
    return this.put<AboutContent>(API_ENDPOINTS.ABOUT, data);
  }

  getMissionVision(): Observable<MissionVisionContent> {
    return this.get<MissionVisionContent>(API_ENDPOINTS.MISSION_VISION);
  }

  updateMissionVision(data: MissionVisionContent): Observable<MissionVisionContent> {
    return this.put<MissionVisionContent>(API_ENDPOINTS.MISSION_VISION, data);
  }

  getInfrastructure(): Observable<InfrastructureContent> {
    return this.get<InfrastructureContent>(API_ENDPOINTS.INFRASTRUCTURE);
  }

  updateInfrastructure(data: InfrastructureContent): Observable<InfrastructureContent> {
    return this.put<InfrastructureContent>(API_ENDPOINTS.INFRASTRUCTURE, data);
  }

  getCurriculum(): Observable<CurriculumContent> {
    return this.get<CurriculumContent>(API_ENDPOINTS.CURRICULUM);
  }

  updateCurriculum(data: CurriculumContent): Observable<CurriculumContent> {
    return this.put<CurriculumContent>(API_ENDPOINTS.CURRICULUM, data);
  }
}
