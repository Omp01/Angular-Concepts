import { Component } from '@angular/core';
import { ChildComponent } from '../child/child';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.html'
})
export class ParentComponent {

  employeeName = 'Rahul Sharma';
  department = 'IT';

  selectedEmployee = '';

  onEmployeeSelected(name: string) {
    this.selectedEmployee = name;
  }
}