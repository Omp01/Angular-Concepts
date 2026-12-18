import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})

export class DataBinding {
  //-------Property Binding----------
  //employeeName = 'Rahul Sharma';
  //isDisabled = true;

  //-------Event Binding----------
  /*
  employeeN = 'Amit'
  changeName() {
    this.employeeN = 'Amit Sharma';
  }
  */

  //-------Two-Way Binding----------
  employeeT = 'Rahul';
}
