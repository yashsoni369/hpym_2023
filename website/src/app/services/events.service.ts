import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  url: string = '';

  constructor(private http: HttpClient) {
    this.url = environment.applicationUrl;
  }

  listEvents(params: any = {}) {
    const query = new URLSearchParams();
    Object.keys(params || {}).forEach((key) => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        query.set(key, String(params[key]));
      }
    });
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return this.http.get(this.url + '/events' + suffix);
  }

  getEvent(eventId: string) {
    return this.http.get(this.url + '/events/' + eventId);
  }

  createEvent(body: any) {
    return this.http.post(this.url + '/events', body);
  }

  updateEvent(eventId: string, body: any) {
    return this.http.put(this.url + '/events/' + eventId, body);
  }

  listRegistrations(eventId: string, params: any = {}) {
    const query = new URLSearchParams();
    Object.keys(params || {}).forEach((key) => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        query.set(key, String(params[key]));
      }
    });
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return this.http.get(this.url + `/events/${eventId}/registrations` + suffix);
  }

  register(eventId: string, body: any) {
    return this.http.post(this.url + `/events/${eventId}/registrations`, body);
  }

  cancelRegistration(eventId: string, registrationId: string) {
    return this.http.post(
      this.url + `/events/${eventId}/registrations/${registrationId}/cancel`,
      {}
    );
  }

  getStats(eventId: string) {
    return this.http.get(this.url + `/events/${eventId}/stats`);
  }
}

