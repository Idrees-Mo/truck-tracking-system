import { Component } from '@angular/core';

@Component({
  selector: 'app-status-legend',
  imports: [],
  templateUrl: './status-legend.html',
  styleUrl: './status-legend.css',
})
export class StatusLegend {
  statusItems = [
    { class: 'status-loading', label: 'LOADING ' },
    { class: 'status-hauling', label: 'HAULING' },
    { class: 'status-dumping', label: 'DUMPING ' },
    { class: 'status-idle', label: 'IDLE ' },
  ];
}
