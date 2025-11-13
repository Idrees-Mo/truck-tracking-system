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
  private isAtTarget = false;
  private timeAtTarget = 0;

  constructor() {}

  startSimulation(): void {
    if (this.isRunning) return;

    this.isRunning = true;

    // Start from loading zone if idle
    if (this.truck.status === 'IDLE') {
      this.truck.x = this.loadingZone.x;
      this.truck.y = this.loadingZone.y;
      this.updateTruckStatus('LOADING');
      this.timeAtTarget = 0;
      this.isAtTarget = true;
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
    this.isAtTarget = false;
    this.timeAtTarget = 0;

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

  private updateTruck(): void {
    const currentX = this.truck.x;
    const currentY = this.truck.y;

    // If we're at a target zone and performing an action
    if (this.isAtTarget) {
      this.timeAtTarget++;

      // Stay a little longer at target to simulate loading/dumping
      if (this.timeAtTarget >= 1) {
        this.isAtTarget = false;
        this.timeAtTarget = 0;

        // Determine next target either loading or dump zone
        if (this.truck.status === 'LOADING') {
          // After loading, go to dump zone
          this.currentTarget = {
            x: this.dumpZone.x,
            y: this.dumpZone.y,
            zone: 'DUMP',
          };
          this.updateTruckStatus('HAULING');
        } else if (this.truck.status === 'DUMPING') {
          // After dumping, go to loading zone
          this.currentTarget = {
            x: this.loadingZone.x,
            y: this.loadingZone.y,
            zone: 'LOADING',
          };
          this.updateTruckStatus('HAULING');
        }
      }
      return;
    }

    // If we have a target and are hauling, move towards it
    if (this.currentTarget && this.truck.status === 'HAULING') {
      this.moveTowardsTarget();

      // Check if we reached the target
      const distanceToTarget = this.calculateDistance(
        currentX,
        currentY,
        this.currentTarget.x,
        this.currentTarget.y
      );

      // Consider reached if within 5 pixels
      if (distanceToTarget < 5) {
        this.truck.x = this.currentTarget.x;
        this.truck.y = this.currentTarget.y;
        this.isAtTarget = true;
        this.timeAtTarget = 0;

        // Set appropriate status based on which zone we reached
        if (this.currentTarget.zone === 'LOADING') {
          this.updateTruckStatus('LOADING');
        } else {
          this.updateTruckStatus('DUMPING');
        }
      }
      return;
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
    const moveDistance = Math.min(distance, 100 + this.truck.speed * 5); // Move faster based on speed

    if (moveDistance > 1) {
      const ratio = moveDistance / distance;
      const newX = currentX + dx * ratio;
      const newY = currentY + dy * ratio;

      this.truck.x = newX;
      this.truck.y = newY;
      this.truck.lastUpdate = new Date();
    }
  }

  private calculateDistance(x1: number, y1: number, x2: number, y2: number): number {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  }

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
