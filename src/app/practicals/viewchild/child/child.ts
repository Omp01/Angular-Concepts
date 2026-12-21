import { Component } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  templateUrl: './child.html'
})
export class ChildComponent {

  employeeName = 'Rahul Sharma';

  showMessage() {
    alert('Hello ' + this.employeeName);
  }

}