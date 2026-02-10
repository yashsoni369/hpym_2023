import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from 'src/app/services/event.service';

@Component({
  selector: 'app-event-form',
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.scss']
})
export class EventFormComponent implements OnInit {

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  loading = false;
  isEditMode = false;
  eventId: string = '';
  formModel: FormGroup;
  errorMsg: string = '';
  successMsg: string = '';

  categories = ['Mahotsav', 'Sabha', 'Shibir', 'Seminar', 'Sports', 'Other'];
  statuses = ['Draft', 'Published', 'Completed', 'Cancelled'];

  ngOnInit(): void {
    this.formModel = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      date: ['', Validators.required],
      location: ['', Validators.required],
      organizer: [''],
      maxCapacity: [0],
      category: ['Other', Validators.required],
      status: ['Draft', Validators.required],
      isActive: [true]
    });

    this.eventId = this.route.snapshot.params['id'];
    if (this.eventId) {
      this.isEditMode = true;
      this.loadEvent();
    }
  }

  loadEvent() {
    this.loading = true;
    this.eventService.getEventById(this.eventId).subscribe(
      (res: any) => {
        var event = res.data;
        this.formModel.patchValue({
          name: event.name,
          description: event.description,
          date: event.date ? event.date.substring(0, 10) : '',
          location: event.location,
          organizer: event.organizer,
          maxCapacity: event.maxCapacity,
          category: event.category,
          status: event.status,
          isActive: event.isActive
        });
        this.loading = false;
      },
      err => {
        this.errorMsg = 'Failed to load event details';
        this.loading = false;
      }
    );
  }

  onSubmit() {
    if (this.formModel.invalid) {
      this.formModel.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMsg = '';
    this.successMsg = '';

    var body = this.formModel.value;

    if (this.isEditMode) {
      this.eventService.updateEvent(this.eventId, body).subscribe(
        (res: any) => {
          this.successMsg = 'Event updated successfully!';
          this.loading = false;
          setTimeout(() => {
            this.router.navigate(['/admin/events']);
          }, 1000);
        },
        err => {
          this.errorMsg = 'Failed to update event. Please try again.';
          this.loading = false;
        }
      );
    } else {
      this.eventService.createEvent(body).subscribe(
        (res: any) => {
          this.successMsg = 'Event created successfully!';
          this.loading = false;
          setTimeout(() => {
            this.router.navigate(['/admin/events']);
          }, 1000);
        },
        err => {
          this.errorMsg = 'Failed to create event. Please try again.';
          this.loading = false;
        }
      );
    }
  }

  goBack() {
    this.router.navigate(['/admin/events']);
  }

  get name() { return this.formModel.get('name'); }
  get date() { return this.formModel.get('date'); }
  get location() { return this.formModel.get('location'); }
  get category() { return this.formModel.get('category'); }
  get status() { return this.formModel.get('status'); }
}
