import { Component } from '@angular/core';

@Component({
  selector: 'app-mine-truck',
  imports: [],
  templateUrl: './mine-truck.html',
  styleUrl: './mine-truck.css',
})
export class MineTruck {
  getTruckPositionStyle(): { left: string; top: string } {
    return {
      left: '350px',
      top: '100px',
    };
  }

  getStatusClass(): string {
    return 'truck status-idle';
  }
}
