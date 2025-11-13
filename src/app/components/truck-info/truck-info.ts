import { Component } from '@angular/core';
import { StatusLegend } from '../status-legend/status-legend';

@Component({
  selector: 'app-truck-info',
  imports: [StatusLegend],
  templateUrl: './truck-info.html',
  styleUrl: './truck-info.css',
})
export class TruckInfo {
  startSimulation(): void {
    console.log('Simulation started');
  }

  stopSimulation(): void {
    console.log('Simulation stopped');
  }

  getStatusIndicatorClass(): string {
    return 'status-indicator';
  }

  getFormattedLastUpdate(): string {
    return '--:--:--';
  }
}
