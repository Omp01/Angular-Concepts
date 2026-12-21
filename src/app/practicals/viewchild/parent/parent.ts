import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { ChildComponent } from '../child/child';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.html'
})
export class ParentComponent implements AfterViewInit {

  @ViewChild(ChildComponent)
  child!: ChildComponent;

  ngAfterViewInit() {
    console.log('Child component initialized');
  }

  callChildMethod() {
    this.child.showMessage();
  }

}