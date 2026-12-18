import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  employeeName : string = "Rahul Sharma";
  employeeId: string = "EMP101";
  department: string = "IT";
  designation: string = "Angular Developer"
}
