import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import { HomeResponse } from './home.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService extends ApiService {

  getHome(): Observable<HomeResponse> {
    return this.get<HomeResponse>(API_ENDPOINTS.HOME);
  }
}
