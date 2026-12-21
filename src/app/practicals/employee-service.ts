import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-service',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-service.html'
})
export class EmployeeServiceComponent {

  employees: {
    id: number;
    name: string;
    department: string;
  }[] = [];

  constructor(private employeeService: EmployeeService) {
    this.employees = this.employeeService.getEmployees();
  }
}