import { Component, inject, OnInit } from '@angular/core';
import { Simulation } from '../../services/simulation';
import { Truck } from '../../models/truck.model';
import { Zone } from '../../models/zone.model';

@Component({
  selector: 'app-mine-truck',
  imports: [],
  templateUrl: './mine-truck.html',
  styleUrl: './mine-truck.css',
})
export class MineTruck implements OnInit {
  truck: Truck | null = null;
  loadingZone: Zone | null = null;
  dumpZone: Zone | null = null;
  private simulationService = inject(Simulation);

  ngOnInit(): void {
    this.truck = this.simulationService.getTruck();
    this.loadingZone = this.simulationService.getLoadingZone();
    this.dumpZone = this.simulationService.getDumpZone();
  }

  // Method to get the truck's position style
  getTruckPositionStyle(): { left: string; top: string } {
    if (!this.truck)
      return {
        left: '0px',
        top: '0px',
      };

    return {
      left: `${this.truck.x}px`,
      top: `${this.truck.y}px`,
    };
  }

  // Method to get the truck's status class for styling
  getStatusClass(): string {
    if (!this.truck) return 'truck status-idle';

    return `truck status-${this.truck.status.toLowerCase()}`;
  }
}
