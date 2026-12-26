import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import { BannerRecord } from './banners.model';

@Injectable({
  providedIn: 'root',
})
export class BannersService extends ApiService {
  getBanners(): Observable<BannerRecord[]> {
    return this.get<unknown>(API_ENDPOINTS.BANNERS).pipe(
      map((res) => normalizeList(res))
    );
  }

  createBanner(data: BannerRecord): Observable<BannerRecord | null> {
    return this.post<unknown>(API_ENDPOINTS.BANNERS, data).pipe(
      map((res) => normalizeItem(res) ?? data)
    );
  }

  updateBanner(id: string, data: BannerRecord): Observable<BannerRecord | null> {
    return this.put<unknown>(`${API_ENDPOINTS.BANNERS}/${id}`, data).pipe(
      map((res) => normalizeItem(res) ?? { ...data, id })
    );
  }

  deleteBanner(id: string): Observable<unknown> {
    return this.delete<unknown>(`${API_ENDPOINTS.BANNERS}/${id}`);
  }
}

function normalizeList(res: unknown): BannerRecord[] {
  const raw = unwrap(res);
  if (Array.isArray(raw)) return raw.filter(isRecord);
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const key of ['banners', 'items', 'results', 'data']) {
      if (Array.isArray(obj[key])) {
        return (obj[key] as unknown[]).filter(isRecord);
      }
    }
  }
  return [];
}

function normalizeItem(res: unknown): BannerRecord | null {
  const raw = unwrap(res);
  if (isRecord(raw)) return raw;
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const key of ['banner', 'item', 'data']) {
      if (isRecord(obj[key])) return obj[key] as BannerRecord;
    }
  }
  return null;
}

function unwrap(res: unknown): unknown {
  if (res && typeof res === 'object' && !Array.isArray(res)) {
    const obj = res as Record<string, unknown>;
    if ('data' in obj && obj['data'] && typeof obj['data'] === 'object') {
      return obj['data'];
    }
  }
  return res;
}

function isRecord(value: unknown): value is BannerRecord {
  return (
    !!value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    (typeof (value as Record<string, unknown>)['title'] === 'string' ||
      typeof (value as Record<string, unknown>)['image'] === 'string')
  );
}
