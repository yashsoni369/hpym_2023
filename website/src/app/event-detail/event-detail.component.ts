import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { EventsService } from '../services/events.service';
declare var bootstrap: any;

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss']
})
export class EventDetailComponent implements OnInit {
  eventId = '';

  loading = false;
  errorMsg = '';
  event: any = null;
  successMsg = '';

  formModel = this.fb.group({
    firstName: ['', Validators.required],
    middleName: [''],
    lastName: ['', Validators.required],
    mobileNo: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
    gender: ['Male', Validators.required],
    dob: [''],
    transport: ['Bus', Validators.required],
    sabha: [''],
    isNew: [false],
    seva: [0]
  });

  constructor(
    private route: ActivatedRoute,
    private eventsService: EventsService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.eventId = this.route.snapshot.paramMap.get('eventId') || '';
    this.fetchEvent();
  }

  fetchEvent() {
    this.loading = true;
    this.eventsService.getEvent(this.eventId).subscribe(
      (res: any) => {
        this.event = res.data;
        this.loading = false;
      },
      (err) => {
        this.errorMsg = err?.error?.message || 'Failed to load event';
        this.loading = false;
      }
    );
  }

  submit() {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.formModel.valid) return;

    const value = this.formModel.value;
    const payload: any = {
      firstName: value.firstName,
      middleName: value.middleName,
      lastName: value.lastName,
      mobileNo: value.mobileNo,
      gender: value.gender,
      transport: value.transport,
      sabha: value.sabha,
      isNew: value.isNew,
      seva: value.seva
    };

    if (value.dob) {
      payload.dob = value.dob;
    }

    this.loading = true;
    this.eventsService.register(this.eventId, payload).subscribe(
      (_res: any) => {
        this.loading = false;
        this.successMsg = 'Registration successful';
        const m = new bootstrap.Modal(document.getElementById('successModal'), {});
        m.show();
        this.formModel.reset({ gender: 'Male', transport: 'Bus', isNew: false, seva: 0 });
      },
      (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Registration failed';
        const m = new bootstrap.Modal(document.getElementById('errorModal'), {});
        m.show();
      }
    );
  }
}

