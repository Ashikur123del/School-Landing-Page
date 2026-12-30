import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import {
  HomePageData,
  createDefaultHomePageData,
  normalizeHomePageData,
} from './home-page.model';

const STORAGE_KEY = 'school_home_page_data';

export interface HomePageSaveResult {
  savedLocally: boolean;
  syncedWithBackend: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class HomePageService extends ApiService {
  private dataSignal = signal<HomePageData>(createDefaultHomePageData());
  readonly data = this.dataSignal.asReadonly();

  /**
   * Shows the locally saved data first, then tries the backend.
   * Works even when the backend is not ready yet.
   */
  load(): void {
    const local = this.readLocal();
    if (local) {
      this.dataSignal.set(local);
    }

    this.get<unknown>(API_ENDPOINTS.HOME_PAGE)
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (res && typeof res === 'object') {
          const merged = normalizeHomePageData(res);
          this.dataSignal.set(merged);
          this.writeLocal(merged);
        }
      });
  }

  readLocal(): HomePageData | null {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return normalizeHomePageData(JSON.parse(raw));
    } catch {
      return null;
    }
  }

  writeLocal(data: HomePageData): boolean {
    if (typeof window === 'undefined') return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }

  save(data: HomePageData): Observable<HomePageSaveResult> {
    const normalized = normalizeHomePageData(data);
    this.dataSignal.set(normalized);
    const savedLocally = this.writeLocal(normalized);

    return this.put<unknown>(API_ENDPOINTS.HOME_PAGE, normalized).pipe(
      map(() => ({ savedLocally, syncedWithBackend: true })),
      catchError(() => of({ savedLocally, syncedWithBackend: false }))
    );
  }
}
