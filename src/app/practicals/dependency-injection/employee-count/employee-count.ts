import { Component } from '@angular/core';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-count',
  standalone: true,
  templateUrl: './employee-count.html'
})
export class EmployeeCountComponent {

  count = 0;

  constructor(private employeeService: EmployeeService) {   //Dependency Injection in the component
    this.count = this.employeeService.getEmployeeCount();
  }
}