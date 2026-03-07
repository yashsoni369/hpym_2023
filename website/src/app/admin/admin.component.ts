import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {

  // Main branch admin component
  pageTitle = 'Administration Panel';

  constructor() { }

  ngOnInit(): void {
    console.log('Initializing admin panel from main branch');
  }

}
