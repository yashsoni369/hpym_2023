import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from 'src/app/services/event.service';
declare var bootstrap: any;
declare let $: any;

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss']
})
export class EventListComponent implements OnInit {
  loading = false;
  events: any[] = [];
  totalRecords = 0;
  deleteModal: any;
  eventToDelete: any = null;
  filterStatus = '';
  filterEventType = '';

  constructor(
    private eventService: EventService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents() {
    this.loading = true;
    const filters: any = {};

    if (this.filterStatus) {
      filters.status = this.filterStatus;
    }
    if (this.filterEventType) {
      filters.eventType = this.filterEventType;
    }

    this.eventService.getAllEvents(filters).subscribe(
      (res: any) => {
        this.events = res.data.events;
        this.totalRecords = res.data.totalRecords;
        this.loading = false;
        this.initializeDataTable();
      },
      err => {
        console.error('Error loading events:', err);
        this.loading = false;
      }
    );
  }

  initializeDataTable() {
    const self = this;
    setTimeout(() => {
      if ($.fn.DataTable.isDataTable('#eventsTable')) {
        $('#eventsTable').DataTable().destroy();
      }

      $('#eventsTable').DataTable({
        autoWidth: true,
        scrollX: true,
        dom: 'lfrtip',
        scrollCollapse: true,
        order: [[2, 'desc']],
        columnDefs: [
          {
            targets: 0,
            orderable: false,
            data: null,
            render: function () {
              return `
                <button class="btn btn-sm btn-primary view-btn me-1" title="View">
                  <i class="fa fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-info edit-btn me-1" title="Edit">
                  <i class="fa fa-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger delete-btn" title="Delete">
                  <i class="fa fa-trash"></i>
                </button>
              `;
            }
          }
        ]
      });

      $('#eventsTable tbody').on('click', 'button.view-btn', function () {
        const data = $('#eventsTable').DataTable().row($(this).parents('tr')).data();
        const eventId = data[1];
        self.viewEvent(eventId);
      });

      $('#eventsTable tbody').on('click', 'button.edit-btn', function () {
        const data = $('#eventsTable').DataTable().row($(this).parents('tr')).data();
        const eventId = data[1];
        self.editEvent(eventId);
      });

      $('#eventsTable tbody').on('click', 'button.delete-btn', function () {
        const data = $('#eventsTable').DataTable().row($(this).parents('tr')).data();
        const eventId = data[1];
        const eventTitle = data[2];
        self.confirmDelete(eventId, eventTitle);
      });
    }, 100);
  }

  applyFilters() {
    this.loadEvents();
  }

  clearFilters() {
    this.filterStatus = '';
    this.filterEventType = '';
    this.loadEvents();
  }

  createEvent() {
    this.router.navigate(['/admin/events/create']);
  }

  viewEvent(eventId: string) {
    this.router.navigate(['/admin/events/view', eventId]);
  }

  editEvent(eventId: string) {
    this.router.navigate(['/admin/events/edit', eventId]);
  }

  confirmDelete(eventId: string, eventTitle: string) {
    this.eventToDelete = { id: eventId, title: eventTitle };
    this.deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'), {});
    this.deleteModal.show();
  }

  deleteEvent() {
    if (!this.eventToDelete) return;

    this.loading = true;
    this.eventService.deleteEvent(this.eventToDelete.id).subscribe(
      (res: any) => {
        this.deleteModal.hide();
        this.eventToDelete = null;
        this.loadEvents();
      },
      err => {
        console.error('Error deleting event:', err);
        alert('Error deleting event. Please try again.');
        this.loading = false;
        this.deleteModal.hide();
      }
    );
  }

  formatDate(date: string): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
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
