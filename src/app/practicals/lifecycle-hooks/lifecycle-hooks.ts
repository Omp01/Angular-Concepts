import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-hooks',
  standalone: true,
  templateUrl: './lifecycle-hooks.html'
})
export class LifecycleHooksComponent
  implements OnInit, AfterViewInit, OnDestroy {

  message = 'Angular Lifecycle Hooks';

  constructor() {
    console.log('1. Constructor executed');
  }

  ngOnInit() {
    console.log('2. ngOnInit executed');
  }

  ngAfterViewInit() {
    console.log('3. ngAfterViewInit executed');
  }

  ngOnDestroy() {
    console.log('4. ngOnDestroy executed');
  }
}