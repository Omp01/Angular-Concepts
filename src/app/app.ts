import { Component } from '@angular/core';
import { LifecycleHooksComponent } from './practicals/lifecycle-hooks/lifecycle-hooks';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LifecycleHooksComponent],
  templateUrl: './app.html'
})
export class AppComponent {}