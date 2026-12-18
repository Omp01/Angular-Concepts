import { Component } from '@angular/core';
import { DirectivesComponent } from './practicals/directives/directives';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DirectivesComponent],
  templateUrl: './app.html'
})
export class App {
}