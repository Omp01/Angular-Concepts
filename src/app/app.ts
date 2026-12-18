import { Component } from '@angular/core';
import { CustomDirectivesComponent } from './practicals/custom-directives/custom-directives';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CustomDirectivesComponent],
  templateUrl: './app.html'
})
export class AppComponent {}