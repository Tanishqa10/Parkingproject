export type VehicleType = 'Car' | 'Motorcycle' | 'Van/Truck';

export interface Ticket {
  id: string;
  licensePlate: string;
  vehicleType: VehicleType;
  entryTime: number;
}
