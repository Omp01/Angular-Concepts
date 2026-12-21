import { Component } from '@angular/core';
import { EmployeeServiceComponent } from './practicals/employee-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeServiceComponent],
  templateUrl: './app.html'
})
export class AppComponent {}