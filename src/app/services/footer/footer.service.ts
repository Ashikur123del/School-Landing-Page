import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import {
  FooterContent,
  createDefaultFooterContent,
  normalizeFooterContent,
} from './footer.model';

const STORAGE_KEY = 'school_footer_data';

export interface FooterSaveResult {
  savedLocally: boolean;
  syncedWithBackend: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class FooterService extends ApiService {
  private dataSignal = signal<FooterContent>(createDefaultFooterContent());
  readonly data = this.dataSignal.asReadonly();

  /** Shows locally saved data first, then tries the backend. */
  load(): void {
    const local = this.readLocal();
    if (local) {
      this.dataSignal.set(local);
    }

    this.get<unknown>(API_ENDPOINTS.FOOTER)
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (res && typeof res === 'object') {
          const merged = normalizeFooterContent(res);
          this.dataSignal.set(merged);
          this.writeLocal(merged);
        }
      });
  }

  readLocal(): FooterContent | null {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return normalizeFooterContent(JSON.parse(raw));
    } catch {
      return null;
    }
  }

  writeLocal(data: FooterContent): boolean {
    if (typeof window === 'undefined') return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }

  save(data: FooterContent): Observable<FooterSaveResult> {
    const normalized = normalizeFooterContent(data);
    this.dataSignal.set(normalized);
    const savedLocally = this.writeLocal(normalized);

    return this.put<unknown>(API_ENDPOINTS.FOOTER, normalized).pipe(
      map(() => ({ savedLocally, syncedWithBackend: true })),
      catchError(() => of({ savedLocally, syncedWithBackend: false }))
    );
  }
}
