import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  templateUrl: './child.html'
})
export class ChildComponent {

  @Input() employeeName: string = '';
  @Input() department: string = '';

  @Output() employeeSelected = new EventEmitter<string>();

  selectEmployee() {
    this.employeeSelected.emit(this.employeeName);
  }
}