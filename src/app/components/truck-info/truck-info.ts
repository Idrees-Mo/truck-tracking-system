import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { StatusLegend } from '../status-legend/status-legend';
import { Truck } from '../../models/truck.model';
import { Simulation } from '../../services/simulation';

@Component({
  selector: 'app-truck-info',
  imports: [CommonModule, StatusLegend],
  templateUrl: './truck-info.html',
  styleUrl: './truck-info.css',
})
export class TruckInfo implements OnInit {
  truck$: Observable<Truck> | undefined;
  isRunning = false;

  private simulationService = inject(Simulation);

  ngOnInit(): void {
    this.truck$ = this.simulationService.truck$;
    this.isRunning = this.simulationService.isSimulationRunning();
  }

  startSimulation(): void {
    this.simulationService.startSimulation();
    this.isRunning = true;
  }

  stopSimulation(): void {
    this.simulationService.stopSimulation();
    this.isRunning = false;
  }

  getStatusIndicatorClass(status: string): string {
    return `status-indicator status-${status.toLowerCase()}`;
  }

  getFormattedLastUpdate(lastUpdate: Date): string {
    if (!lastUpdate) return 'N/A';

    return new Date(lastUpdate).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  getStatusText(status: string): string {
    const statusMap: { [key: string]: string } = {
      IDLE: 'Idle',
      LOADING: 'Loading',
      HAULING: 'Hauling',
      DUMPING: 'Dumping',
    };
    return statusMap[status] || status;
  }
}
