import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Concert, Paged } from '../models/concert.model';

const API = 'http://localhost:4000/api';

@Injectable({ providedIn: 'root' })

export class ConcertService {
  private http = inject(HttpClient);
  private base = `${API}/concerts`;

  list(query?: { q?: string; page?: number; limit?: number }): Observable<Paged<Concert>> {
    let params = new HttpParams();
    if (query?.q) params = params.set('q', query.q);
    if (query?.page != null) params = params.set('page', String(query.page));
    if (query?.limit != null) params = params.set('limit', String(query.limit));
    return this.http.get<Paged<Concert>>(this.base, { params });
  }

get(slug: string) {
  return this.http.get<Concert>(`${this.base}/${slug}`);
}

create(payload: Partial<Concert>): Observable<Concert> {
  return this.http.post<Concert>(this.base, payload);
}


  update(slug: string, payload: Partial<Concert>): Observable<Concert> {
    return this.http.put<Concert>(`${this.base}/${slug}`, payload);
  }

  remove(slug: string): Observable<Concert> {
    return this.http.delete<Concert>(`${this.base}/${slug}`);
  }
}
