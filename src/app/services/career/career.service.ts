import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import { JobOpening } from './career.model';

@Injectable({
  providedIn: 'root',
})
export class CareerService extends ApiService {
  getJobs(): Observable<JobOpening[]> {
    return this.get<unknown>(API_ENDPOINTS.CAREER).pipe(
      map((res) => normalizeList(res))
    );
  }

  createJob(data: JobOpening): Observable<JobOpening | null> {
    return this.post<unknown>(API_ENDPOINTS.CAREER, data).pipe(
      map((res) => normalizeItem(res) ?? data)
    );
  }

  updateJob(id: string, data: JobOpening): Observable<JobOpening | null> {
    return this.put<unknown>(`${API_ENDPOINTS.CAREER}/${id}`, data).pipe(
      map((res) => normalizeItem(res) ?? { ...data, id })
    );
  }

  deleteJob(id: string): Observable<unknown> {
    return this.delete<unknown>(`${API_ENDPOINTS.CAREER}/${id}`);
  }
}

function normalizeList(res: unknown): JobOpening[] {
  const raw = unwrap(res);
  if (Array.isArray(raw)) return raw.filter(isRecord);
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const key of ['jobs', 'careers', 'items', 'results', 'data']) {
      if (Array.isArray(obj[key])) {
        return (obj[key] as unknown[]).filter(isRecord);
      }
    }
  }
  return [];
}

function normalizeItem(res: unknown): JobOpening | null {
  const raw = unwrap(res);
  if (isRecord(raw)) return raw;
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const key of ['job', 'career', 'item', 'data']) {
      if (isRecord(obj[key])) return obj[key] as JobOpening;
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

function isRecord(value: unknown): value is JobOpening {
  return (
    !!value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    typeof (value as Record<string, unknown>)['title'] === 'string'
  );
}
