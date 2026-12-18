import { Component } from '@angular/core';
import { HighlightDirective } from './highlight.directive';

@Component({
  selector: 'app-custom-directives',
  standalone: true,
  imports: [HighlightDirective],
  templateUrl: './custom-directives.html'
})
export class CustomDirectivesComponent {}