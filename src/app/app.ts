import { Component } from '@angular/core';
import { EmployeeListComponent } from './practicals/dependency-injection/employee-list/employee-list';
import { EmployeeCountComponent } from './practicals/dependency-injection/employee-count/employee-count';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    EmployeeListComponent,
    EmployeeCountComponent
  ],
  templateUrl: './app.html'
})
export class AppComponent {}