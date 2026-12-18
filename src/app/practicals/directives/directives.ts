import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './directives.html'
})
export class DirectivesComponent {

  showEmployees = true;

  employees = [
    { name: 'Rahul', department: 'IT' },
    { name: 'Priya', department: 'HR' },
    { name: 'Amit', department: 'Finance' }
  ];

}