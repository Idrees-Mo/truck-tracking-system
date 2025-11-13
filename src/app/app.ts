import { Component, signal } from '@angular/core';
import { SiteMap } from './components/site-map/site-map';
@Component({
  selector: 'app-root',
  imports: [SiteMap],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Mine Site Truck Tracking System');
}
