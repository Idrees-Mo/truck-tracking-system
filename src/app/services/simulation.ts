import { Injectable } from '@angular/core';
import { Truck } from '../models/truck.model';
import { Zone } from '../models/zone.model';

@Injectable({
  providedIn: 'root',
})
export class Simulation {
  private truck: Truck = {
    id: 'T-001',
    x: 150,
    y: 125,
    status: 'IDLE',
    speed: 0,
    lastUpdate: new Date(),
  };

  private loadingZone: Zone = { x: 150, y: 125, width: 200, height: 150, type: 'LOADING' };
  private dumpZone: Zone = { x: 850, y: 675, width: 200, height: 150, type: 'DUMP' };

  constructor() {}

  getTruck(): Truck {
    return { ...this.truck };
  }

  getLoadingZone(): Zone {
    return { ...this.loadingZone };
  }

  getDumpZone(): Zone {
    return { ...this.dumpZone };
  }
}
