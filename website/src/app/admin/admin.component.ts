import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {

  // Admin dashboard component - Feature Branch Version
  title = 'Admin Dashboard v2';

  constructor() { }

  ngOnInit(): void {
    console.log('Admin component initialized - feature branch');
  }

}
