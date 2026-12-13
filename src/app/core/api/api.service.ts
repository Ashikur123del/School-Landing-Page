import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './api.config';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(protected http: HttpClient) {}

  protected get<T>(
    endpoint: string,
    params?: HttpParams
  ): Observable<T> {
    return this.http.get<T>(
      `${API_CONFIG.baseUrl}${endpoint}`,
      { params }
    );
  }

  protected post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(
      `${API_CONFIG.baseUrl}${endpoint}`,
      body
    );
  }

  protected put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(
      `${API_CONFIG.baseUrl}${endpoint}`,
      body
    );
  }

  protected delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(
      `${API_CONFIG.baseUrl}${endpoint}`
    );
  }
}
