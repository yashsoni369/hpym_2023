import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from 'src/app/services/event.service';

@Component({
  selector: 'app-event-view',
  templateUrl: './event-view.component.html',
  styleUrls: ['./event-view.component.scss']
})
export class EventViewComponent implements OnInit {
  loading = false;
  event: any = null;
  eventId: string = '';

  constructor(
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.eventId = params['id'];
        this.loadEvent();
      } else {
        this.router.navigate(['/admin/events']);
      }
    });
  }

  loadEvent() {
    this.loading = true;
    this.eventService.getEventById(this.eventId).subscribe(
      (res: any) => {
        this.event = res.data;
        this.loading = false;
      },
      err => {
        console.error('Error loading event:', err);
        alert('Error loading event details');
        this.loading = false;
        this.router.navigate(['/admin/events']);
      }
    );
  }

  editEvent() {
    this.router.navigate(['/admin/events/edit', this.eventId]);
  }

  goBack() {
    this.router.navigate(['/admin/events']);
  }

  updateStatus(status: string) {
    if (!confirm(`Are you sure you want to change the status to "${status}"?`)) {
      return;
    }

    this.loading = true;
    this.eventService.updateEventStatus(this.eventId, status).subscribe(
      (res: any) => {
        this.event.status = status;
        alert('Status updated successfully!');
        this.loading = false;
      },
      err => {
        console.error('Error updating status:', err);
        alert('Error updating status. Please try again.');
        this.loading = false;
      }
    );
  }

  formatDate(date: string): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  }

  formatDateTime(date: string): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Published':
        return 'badge bg-success';
      case 'Draft':
        return 'badge bg-secondary';
      case 'Cancelled':
        return 'badge bg-danger';
      case 'Completed':
        return 'badge bg-info';
      default:
        return 'badge bg-secondary';
    }
  }
}
