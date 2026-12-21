import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees = [
    { id: 1, name: 'Rahul', department: 'IT' },
    { id: 2, name: 'Priya', department: 'HR' },
    { id: 3, name: 'Amit', department: 'Finance' }
  ];

  getEmployees() {
    return this.employees;
  }

  getEmployeeCount() {
    return this.employees.length;
  }
}