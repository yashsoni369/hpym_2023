import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from 'src/app/services/event.service';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss']
})
export class EventDetailComponent implements OnInit {

  constructor(
    private eventService: EventService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  loading = false;
  event: any = null;
  stats: any = null;
  eventId: string = '';

  ngOnInit(): void {
    this.eventId = this.route.snapshot.params['id'];
    this.loadEventStats();
  }

  loadEventStats() {
    this.loading = true;
    this.eventService.getEventStats(this.eventId).subscribe(
      (res: any) => {
        this.event = res.data.event;
        this.stats = res.data.stats;
        this.loading = false;
      },
      err => {
        this.loading = false;
      }
    );
  }

  navigateToEdit() {
    this.router.navigate(['/admin/events', this.eventId, 'edit']);
  }

  goBack() {
    this.router.navigate(['/admin/events']);
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Draft': return 'bg-secondary';
      case 'Published': return 'bg-success';
      case 'Completed': return 'bg-primary';
      case 'Cancelled': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  getCategoryBadgeClass(category: string): string {
    switch (category) {
      case 'Mahotsav': return 'bg-warning text-dark';
      case 'Sabha': return 'bg-info text-dark';
      case 'Shibir': return 'bg-primary';
      case 'Seminar': return 'bg-success';
      case 'Sports': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
