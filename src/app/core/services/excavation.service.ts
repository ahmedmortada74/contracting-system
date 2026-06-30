import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ExcavationTransaction } from '../models/excavation.model';

@Injectable({ providedIn: 'root' })
export class ExcavationService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Excavation`;

  getAll(siteId?: number, from?: string, to?: string): Observable<ExcavationTransaction[]> {
    let p = new HttpParams();
    if (siteId) p = p.set('siteId', siteId);
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get<ExcavationTransaction[]>(this.url, { params: p });
  }
  create(e: any): Observable<any> { return this.http.post(this.url, e); }
  update(id: number, e: any): Observable<any> { return this.http.put(`${this.url}/${id}`, e); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.url}/${id}`); }
}
