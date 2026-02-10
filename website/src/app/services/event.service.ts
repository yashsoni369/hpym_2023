import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  url: string = '';
  constructor(private http: HttpClient) {
    this.url = environment.applicationUrl;
  }

  getAllEvents(params?: any) {
    let queryStr = '';
    if (params) {
      const parts: string[] = [];
      if (params.status) parts.push('status=' + params.status);
      if (params.category) parts.push('category=' + params.category);
      if (params.isActive !== undefined) parts.push('isActive=' + params.isActive);
      if (parts.length > 0) queryStr = '?' + parts.join('&');
    }
    return this.http.get(this.url + '/events' + queryStr);
  }

  getEventById(id: string) {
    return this.http.get(this.url + '/events/' + id);
  }

  createEvent(body: any) {
    return this.http.post(this.url + '/events', body);
  }

  updateEvent(id: string, body: any) {
    return this.http.put(this.url + '/events/' + id, body);
  }

  deleteEvent(id: string) {
    return this.http.delete(this.url + '/events/' + id);
  }

  getEventStats(id: string) {
    return this.http.get(this.url + '/events/' + id + '/stats');
  }

  getPublishedEvents() {
    return this.http.get(this.url + '/events/published');
  }
}
