import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { LoginComponent } from './components/login/login.component';
import { RegDashboardComponent } from './components/reg-dashboard/reg-dashboard.component';
import { RegListComponent } from './components/reg-list/reg-list.component';
import { RegTransportComponent } from './components/reg-transport/reg-transport.component';
import { EventListComponent } from './components/event-list/event-list.component';
import { EventFormComponent } from './components/event-form/event-form.component';
import { EventViewComponent } from './components/event-view/event-view.component';

const routes: Routes = [
  {
    path: '', component: AdminComponent, children: [

      { path: '', pathMatch:'full',redirectTo:'registerations' },
      { path: 'login', component: LoginComponent },
      { path: 'registerations', component: RegListComponent },
      { path: 'dashboard', component: RegDashboardComponent },
      { path: 'transport', component: RegTransportComponent },
      { path: 'events', component: EventListComponent },
      { path: 'events/create', component: EventFormComponent },
      { path: 'events/edit/:id', component: EventFormComponent },
      { path: 'events/view/:id', component: EventViewComponent }
    ]
  },

  // login
  // dashboard
  // list
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
