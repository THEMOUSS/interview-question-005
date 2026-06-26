import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface QueueResult {
  queueNumber: string;
  issuedAt: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class QueueService {
  private baseUrl = `${environment.apiUrl}/queue`;

  constructor(private http: HttpClient) {}

  getCurrent(): Observable<QueueResult> {
    return this.http.get<QueueResult>(`${this.baseUrl}/current`);
  }

  takeQueue(): Observable<QueueResult> {
    return this.http.post<QueueResult>(`${this.baseUrl}/take`, {});
  }

  resetQueue(): Observable<QueueResult> {
    return this.http.post<QueueResult>(`${this.baseUrl}/reset`, {});
  }
}
