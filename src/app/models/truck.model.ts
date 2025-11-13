export interface Truck {
  id: string;
  x: number;
  y: number;
  status: TruckStatus;
  speed: number;
  lastUpdate: Date;
}

export type TruckStatus = 'LOADING' | 'HAULING' | 'DUMPING' | 'IDLE';
