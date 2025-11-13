import { Component, signal } from '@angular/core';
import { SiteMap } from './components/site-map/site-map';
import { TruckInfo } from './components/truck-info/truck-info';
@Component({
  selector: 'app-root',
  imports: [SiteMap, TruckInfo],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Mine Site Truck Tracking System');
}
