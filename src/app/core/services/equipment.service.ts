import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Equipment, EquipmentDailyLog } from '../models/equipment.model';

@Injectable({ providedIn: 'root' })
export class EquipmentService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Equipment`;

  getAll(active?: boolean, supplierId?: number): Observable<Equipment[]> {
    let p = new HttpParams();
    if (active !== undefined) p = p.set('active', active);
    if (supplierId) p = p.set('supplierId', supplierId);
    return this.http.get<Equipment[]>(this.url, { params: p });
  }
  getById(id: number): Observable<Equipment> { return this.http.get<Equipment>(`${this.url}/${id}`); }
  create(e: any): Observable<Equipment> { return this.http.post<Equipment>(this.url, e); }
  update(id: number, e: any): Observable<Equipment> { return this.http.put<Equipment>(`${this.url}/${id}`, e); }
  toggleActive(id: number): Observable<any> { return this.http.patch(`${this.url}/${id}/toggle-active`, {}); }

  // Daily Logs
  getLogs(siteId?: number, equipmentId?: number, from?: string, to?: string): Observable<EquipmentDailyLog[]> {
    let p = new HttpParams();
    if (siteId) p = p.set('siteId', siteId);
    if (equipmentId) p = p.set('equipmentId', equipmentId);
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get<EquipmentDailyLog[]>(`${this.url}/daily-log`, { params: p });
  }
  createLog(log: any): Observable<any> { return this.http.post(`${this.url}/daily-log`, log); }
  updateLog(id: number, log: any): Observable<any> { return this.http.put(`${this.url}/daily-log/${id}`, log); }
  deleteLog(id: number): Observable<any> { return this.http.delete(`${this.url}/daily-log/${id}`); }
}
