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
  eventForm: FormGroup;
  loading = false;
  isEditMode = false;
  eventId: string = '';
  pageTitle = 'Create Event';

  eventTypes = ['Sabha', 'Festival', 'Shibir', 'Satsang', 'Social', 'Service', 'Other'];
  statusOptions = ['Draft', 'Published', 'Cancelled', 'Completed'];
  targetAudienceOptions = ['All', 'Youth', 'Children', 'Families', 'Specific'];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.eventForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      eventType: ['Other', Validators.required],
      eventDate: ['', Validators.required],
      eventEndDate: [''],
      location: [''],
      address: [''],
      venue: [''],
      city: [''],
      pinCode: [''],
      maxCapacity: [0],
      registrationRequired: [false],
      registrationDeadline: [''],
      registrationFee: [0],
      contactPerson: [''],
      contactMobile: [''],
      contactEmail: [''],
      status: ['Draft', Validators.required],
      imageUrl: [''],
      targetAudience: ['All'],
      sabhaName: [''],
      mandalName: [''],
      additionalDetails: [''],
      isActive: [true]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.eventId = params['id'];
        this.pageTitle = 'Edit Event';
        this.loadEvent();
      }
    });
  }

  loadEvent() {
    this.loading = true;
    this.eventService.getEventById(this.eventId).subscribe(
      (res: any) => {
        const event = res.data;

        // Format dates for input fields
        if (event.eventDate) {
          event.eventDate = this.formatDateForInput(event.eventDate);
        }
        if (event.eventEndDate) {
          event.eventEndDate = this.formatDateForInput(event.eventEndDate);
        }
        if (event.registrationDeadline) {
          event.registrationDeadline = this.formatDateForInput(event.registrationDeadline);
        }

        this.eventForm.patchValue(event);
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

  formatDateForInput(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  }

  onSubmit() {
    if (this.eventForm.invalid) {
      Object.keys(this.eventForm.controls).forEach(key => {
        this.eventForm.controls[key].markAsTouched();
      });
      return;
    }

    this.loading = true;
    const formData = this.eventForm.value;

    if (this.isEditMode) {
      this.eventService.updateEvent(this.eventId, formData).subscribe(
        (res: any) => {
          alert('Event updated successfully!');
          this.router.navigate(['/admin/events']);
        },
        err => {
          console.error('Error updating event:', err);
          alert('Error updating event. Please try again.');
          this.loading = false;
        }
      );
    } else {
      this.eventService.createEvent(formData).subscribe(
        (res: any) => {
          alert('Event created successfully!');
          this.router.navigate(['/admin/events']);
        },
        err => {
          console.error('Error creating event:', err);
          alert('Error creating event. Please try again.');
          this.loading = false;
        }
      );
    }
  }

  onCancel() {
    this.router.navigate(['/admin/events']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.eventForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
