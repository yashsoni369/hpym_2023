import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from 'src/app/services/event.service';
declare var bootstrap: any;

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss']
})
export class EventListComponent implements OnInit {

  constructor(private eventService: EventService, private router: Router) { }

  loading = false;
  events: any[] = [];
  toDeleteEvent: any = null;
  confirmModal: any;
  filterStatus: string = '';
  filterCategory: string = '';

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents() {
    this.loading = true;
    var params: any = {};
    if (this.filterStatus) params.status = this.filterStatus;
    if (this.filterCategory) params.category = this.filterCategory;

    this.eventService.getAllEvents(params).subscribe(
      (res: any) => {
        this.events = res.data;
        this.loading = false;
      },
      err => {
        this.loading = false;
      }
    );
  }

  onFilterChange() {
    this.loadEvents();
  }

  navigateToCreate() {
    this.router.navigate(['/admin/events/new']);
  }

  navigateToEdit(id: string) {
    this.router.navigate(['/admin/events', id, 'edit']);
  }

  navigateToDetail(id: string) {
    this.router.navigate(['/admin/events', id]);
  }

  confirmDelete(event: any) {
    this.toDeleteEvent = event;
    this.confirmModal = new bootstrap.Modal(document.getElementById('deleteEventModal'), {});
    this.confirmModal.show();
  }

  deleteEvent() {
    if (!this.toDeleteEvent) return;
    this.eventService.deleteEvent(this.toDeleteEvent._id).subscribe(
      (res: any) => {
        this.confirmModal.hide();
        this.toDeleteEvent = null;
        this.loadEvents();
      },
      err => {
        this.confirmModal.hide();
      }
    );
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
