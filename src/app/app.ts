import { Component } from '@angular/core';
import { ParentComponent } from './practicals/input-output/parent/parent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  templateUrl: './app.html'
})
export class AppComponent {}