import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  url: string = '';

  constructor(private http: HttpClient) {
    this.url = environment.applicationUrl;
  }

  createEvent(eventData: any): Observable<any> {
    return this.http.post(this.url + '/events', eventData);
  }

  getAllEvents(filters?: any): Observable<any> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
          params = params.append(key, filters[key]);
        }
      });
    }
    return this.http.get(this.url + '/events', { params });
  }

  getEventById(id: string): Observable<any> {
    return this.http.get(this.url + '/events/' + id);
  }

  updateEvent(id: string, eventData: any): Observable<any> {
    return this.http.put(this.url + '/events/' + id, eventData);
  }

  deleteEvent(id: string): Observable<any> {
    return this.http.delete(this.url + '/events/' + id);
  }

  getUpcomingEvents(): Observable<any> {
    return this.http.get(this.url + '/events/upcoming');
  }

  getPastEvents(): Observable<any> {
    return this.http.get(this.url + '/events/past');
  }

  updateEventStatus(id: string, status: string): Observable<any> {
    return this.http.put(this.url + '/events/' + id + '/status', { status });
  }

  getEventsByType(type: string): Observable<any> {
    return this.http.get(this.url + '/events/type/' + type);
  }

  getEventStats(): Observable<any> {
    return this.http.get(this.url + '/events/stats');
  }
}
