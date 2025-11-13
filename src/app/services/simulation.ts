import { Injectable, OnDestroy } from '@angular/core';
import { interval, Subscription, Subject } from 'rxjs';
import { Truck, TruckStatus } from '../models/truck.model';
import { Zone } from '../models/zone.model';

@Injectable({
  providedIn: 'root',
})
export class Simulation implements OnDestroy {
  private truck: Truck = {
    id: 'T-001',
    x: 150,
    y: 125,
    status: 'IDLE', // Initial status
    speed: 0,
    lastUpdate: new Date(),
  };

  private loadingZone: Zone = { x: 150, y: 125, width: 200, height: 150, type: 'LOADING' };
  private dumpZone: Zone = { x: 850, y: 675, width: 200, height: 150, type: 'DUMP' };

  private simulationSubscription: Subscription | null = null;
  private isRunning = false;

  private truckUpdateSubject = new Subject<Truck>();

  // Truck observable for subscribers to listen to truck updates
  public truck$ = this.truckUpdateSubject.asObservable();

  // Move to either loading or dump zone
  private currentTarget: { x: number; y: number; zone: 'LOADING' | 'DUMP' } | null = null;

  constructor() {}

  startSimulation(): void {
    if (this.isRunning) return;

    this.isRunning = true;

    // Start from loading zone if idle
    if (this.truck.status === 'IDLE') {
      this.truck.x = this.loadingZone.x;
      this.truck.y = this.loadingZone.y;
      this.updateTruckStatus('LOADING');
    }

    // Update truck position every 2 seconds as per assignment requirement with Interval Operator
    this.simulationSubscription = interval(2000).subscribe(() => {
      this.updateTruck();
      this.notifySubscribers();
    });
  }

  stopSimulation(): void {
    if (!this.isRunning) return;

    this.isRunning = false;
    this.currentTarget = null;

    if (this.simulationSubscription) {
      this.simulationSubscription.unsubscribe();
      this.simulationSubscription = null;
    }

    this.updateTruckStatus('IDLE');
    this.notifySubscribers();
  }

  getTruck(): Truck {
    return { ...this.truck };
  }

  getLoadingZone(): Zone {
    return { ...this.loadingZone };
  }

  getDumpZone(): Zone {
    return { ...this.dumpZone };
  }

  isSimulationRunning(): boolean {
    return this.isRunning;
  }

  private notifySubscribers(): void {
    // Emit the updated truck state
    this.truckUpdateSubject.next(this.getTruck());
  }

  // For now simple logic to move truck from loading to dump zone
  private updateTruck(): void {
    if (this.truck.status === 'LOADING') {
      // After loading, go to dump zone
      this.currentTarget = {
        x: this.dumpZone.x,
        y: this.dumpZone.y,
        zone: 'DUMP',
      };
      this.updateTruckStatus('HAULING');
    }
    // If we have a target and are hauling, move towards it
    if (this.currentTarget && this.truck.status === 'HAULING') {
      this.moveTowardsTarget();
    }
  }

  private moveTowardsTarget(): void {
    if (!this.currentTarget) return;

    const currentX = this.truck.x;
    const currentY = this.truck.y;
    const targetX = this.currentTarget.x;
    const targetY = this.currentTarget.y;

    const dx = targetX - currentX;
    const dy = targetY - currentY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Move a significant portion of the distance (faster movement)
    const moveDistance = Math.min(distance, 100);

    if (moveDistance > 1) {
      const ratio = moveDistance / distance;
      const newX = currentX + dx * ratio;
      const newY = currentY + dy * ratio;

      this.truck.x = newX;
      this.truck.y = newY;
      this.truck.lastUpdate = new Date();
    }
  }

  // Update truck status and speed accordingly
  private updateTruckStatus(newStatus: TruckStatus): void {
    this.truck.status = newStatus;

    switch (newStatus) {
      case 'LOADING':
        this.truck.speed = 0;
        break;
      case 'HAULING':
        this.truck.speed = Math.floor(Math.random() * 20) + 30; // 30-50 km/h
        break;
      case 'DUMPING':
        this.truck.speed = 0;
        break;
      case 'IDLE':
        this.truck.speed = 0;
        break;
    }

    this.truck.lastUpdate = new Date();
  }

  ngOnDestroy(): void {
    this.stopSimulation();
    this.truckUpdateSubject.complete();
  }
}
