import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import { EventRecord } from './events.model';

@Injectable({
  providedIn: 'root',
})
export class EventsService extends ApiService {
  getEvents(): Observable<EventRecord[]> {
    return this.get<unknown>(API_ENDPOINTS.EVENTS).pipe(
      map((res) => normalizeList(res))
    );
  }

  createEvent(data: EventRecord): Observable<EventRecord | null> {
    return this.post<unknown>(API_ENDPOINTS.EVENTS, data).pipe(
      map((res) => normalizeItem(res) ?? data)
    );
  }

  updateEvent(id: string, data: EventRecord): Observable<EventRecord | null> {
    return this.put<unknown>(`${API_ENDPOINTS.EVENTS}/${id}`, data).pipe(
      map((res) => normalizeItem(res) ?? { ...data, id })
    );
  }

  deleteEvent(id: string): Observable<unknown> {
    return this.delete<unknown>(`${API_ENDPOINTS.EVENTS}/${id}`);
  }
}

function normalizeList(res: unknown): EventRecord[] {
  const raw = unwrap(res);
  if (Array.isArray(raw)) return raw.filter(isRecord);
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const key of ['events', 'items', 'results', 'data']) {
      if (Array.isArray(obj[key])) {
        return (obj[key] as unknown[]).filter(isRecord);
      }
    }
  }
  return [];
}

function normalizeItem(res: unknown): EventRecord | null {
  const raw = unwrap(res);
  if (isRecord(raw)) return raw;
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const key of ['event', 'item', 'data']) {
      if (isRecord(obj[key])) return obj[key] as EventRecord;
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

function isRecord(value: unknown): value is EventRecord {
  return (
    !!value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    typeof (value as Record<string, unknown>)['title'] === 'string'
  );
}
