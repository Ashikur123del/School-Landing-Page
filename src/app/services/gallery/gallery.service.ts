import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import { GalleryPhotoRecord, GalleryVideoRecord } from './gallery.model';

@Injectable({
  providedIn: 'root',
})
export class GalleryService extends ApiService {
  /* ---------- PHOTOS ---------- */
  getPhotos(): Observable<GalleryPhotoRecord[]> {
    return this.get<unknown>(API_ENDPOINTS.PHOTO_GALLERY).pipe(
      map((res) => normalizeList(res, 'photos'))
    );
  }

  createPhoto(data: GalleryPhotoRecord): Observable<GalleryPhotoRecord | null> {
    return this.post<unknown>(API_ENDPOINTS.PHOTO_GALLERY, data).pipe(
      map((res) => normalizeItem(res, 'photo') ?? data)
    );
  }

  updatePhoto(id: string, data: GalleryPhotoRecord): Observable<GalleryPhotoRecord | null> {
    return this.put<unknown>(`${API_ENDPOINTS.PHOTO_GALLERY}/${id}`, data).pipe(
      map((res) => normalizeItem(res, 'photo') ?? { ...data, id })
    );
  }

  deletePhoto(id: string): Observable<unknown> {
    return this.delete<unknown>(`${API_ENDPOINTS.PHOTO_GALLERY}/${id}`);
  }

  /* ---------- VIDEOS ---------- */
  getVideos(): Observable<GalleryVideoRecord[]> {
    return this.get<unknown>(API_ENDPOINTS.VIDEO_GALLERY).pipe(
      map((res) => normalizeList(res, 'videos'))
    );
  }

  createVideo(data: GalleryVideoRecord): Observable<GalleryVideoRecord | null> {
    return this.post<unknown>(API_ENDPOINTS.VIDEO_GALLERY, data).pipe(
      map((res) => normalizeItem(res, 'video') ?? data)
    );
  }

  updateVideo(id: string, data: GalleryVideoRecord): Observable<GalleryVideoRecord | null> {
    return this.put<unknown>(`${API_ENDPOINTS.VIDEO_GALLERY}/${id}`, data).pipe(
      map((res) => normalizeItem(res, 'video') ?? { ...data, id })
    );
  }

  deleteVideo(id: string): Observable<unknown> {
    return this.delete<unknown>(`${API_ENDPOINTS.VIDEO_GALLERY}/${id}`);
  }
}

function normalizeList<T>(res: unknown, key: string): T[] {
  const raw = unwrap(res);
  if (Array.isArray(raw)) return raw.filter(isRecord) as T[];
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const k of [key, 'items', 'results', 'data']) {
      if (Array.isArray(obj[k])) {
        return (obj[k] as unknown[]).filter(isRecord) as T[];
      }
    }
  }
  return [];
}

function normalizeItem<T>(res: unknown, key: string): T | null {
  const raw = unwrap(res);
  if (isRecord(raw)) return raw as T;
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const k of [key, 'item', 'data']) {
      if (isRecord(obj[k])) return obj[k] as T;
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
