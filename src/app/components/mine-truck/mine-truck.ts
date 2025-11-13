import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Simulation } from '../../services/simulation';
import { Truck } from '../../models/truck.model';
import { Zone } from '../../models/zone.model';

@Component({
  selector: 'app-mine-truck',
  imports: [CommonModule],
  templateUrl: './mine-truck.html',
  styleUrl: './mine-truck.css',
})
export class MineTruck implements OnInit {
  truck$: Observable<Truck> | undefined;
  loadingZone: Zone | null = null;
  dumpZone: Zone | null = null;
  isRunning = false;

  private simulationService = inject(Simulation);

  ngOnInit(): void {
    this.truck$ = this.simulationService.truck$;
    this.loadingZone = this.simulationService.getLoadingZone();
    this.dumpZone = this.simulationService.getDumpZone();
    this.isRunning = this.simulationService.isSimulationRunning();
  }

  // Method to get the truck's position style - now takes truck as parameter
  getTruckPositionStyle(truck: Truck): { left: string; top: string } {
    return {
      left: `${truck.x}px`,
      top: `${truck.y}px`,
    };
  }

  // Method to get the truck's status class for styling - now takes truck as parameter
  getStatusClass(truck: Truck): string {
    return `truck status-${truck.status.toLowerCase()}`;
  }
}
