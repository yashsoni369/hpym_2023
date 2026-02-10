import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventsService } from '../services/events.service';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent implements OnInit {
  loading = false;
  errorMsg = '';
  events: any[] = [];

  constructor(private eventsService: EventsService, private router: Router) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch() {
    this.loading = true;
    this.errorMsg = '';
    this.eventsService.listEvents({}).subscribe(
      (res: any) => {
        this.events = res.data || [];
        this.loading = false;
      },
      (err) => {
        this.errorMsg = err?.error?.message || 'Failed to load events';
        this.loading = false;
      }
    );
  }

  goToEvent(event: any) {
    this.router.navigate(['/events', event._id]);
  }
}

