import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../core/api/api.service';
import { API_ENDPOINTS } from '../../core/api/endpoints';
import { ContactContent } from './contact.model';

@Injectable({
  providedIn: 'root',
})
export class ContactService extends ApiService {
  getContact(): Observable<ContactContent | null> {
    return this.get<unknown>(API_ENDPOINTS.CONTACT).pipe(
      map((res) => normalizeContact(res))
    );
  }

  updateContact(data: ContactContent): Observable<ContactContent | null> {
    return this.put<unknown>(API_ENDPOINTS.CONTACT, data).pipe(
      map((res) => normalizeContact(res) ?? data)
    );
  }
}

function normalizeContact(res: unknown): ContactContent | null {
  let raw = res;
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    if ('data' in obj && obj['data'] && typeof obj['data'] === 'object') {
      raw = obj['data'];
    }
  }
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    if ('contact' in obj && obj['contact'] && typeof obj['contact'] === 'object') {
      raw = obj['contact'];
    }
  }
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    if (Array.isArray(obj['contactCards']) || Array.isArray(obj['institutionCodes'])) {
      return raw as ContactContent;
    }
  }
  return null;
}
