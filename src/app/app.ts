import { Component, signal } from '@angular/core';

import { Features } from './componets/features/features';
import { RouterLink } from '@angular/router';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Features, RouterLink],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('taskflow');
}
