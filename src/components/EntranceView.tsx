import { useState } from 'react';
import { Car } from 'lucide-react';
import { VehicleType, Ticket } from '../types';
import { saveTicket } from '../utils/storage';

export function EntranceView() {
  const [licensePlate, setLicensePlate] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>('Car');
  const [generatedTicket, setGeneratedTicket] = useState<Ticket | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!licensePlate.trim()) {
      alert('Please enter a license plate number');
      return;
    }

    const ticket: Ticket = {
      id: `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      licensePlate: licensePlate.trim().toUpperCase(),
      vehicleType,
      entryTime: Date.now(),
    };

    saveTicket(ticket);
    setGeneratedTicket(ticket);
    setLicensePlate('');
  };

  const formatDateTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <Car className="w-8 h-8 text-green-600" />
          <h2 className="text-3xl font-bold text-gray-800">Entrance - Check In</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="licensePlate" className="block text-sm font-semibold text-gray-700 mb-2">
              License Plate Number
            </label>
            <input
              type="text"
              id="licensePlate"
              value={licensePlate}
              onChange={(e) => setLicensePlate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
              placeholder="Enter license plate"
              required
            />
          </div>

          <div>
            <label htmlFor="vehicleType" className="block text-sm font-semibold text-gray-700 mb-2">
              Vehicle Type
            </label>
            <select
              id="vehicleType"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value as VehicleType)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
            >
              <option value="Car">Car</option>
              <option value="Motorcycle">Motorcycle</option>
              <option value="Van/Truck">Van/Truck</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            Generate Ticket
          </button>
        </form>

        {generatedTicket && (
          <div className="mt-8 p-6 bg-green-50 border-2 border-green-200 rounded-lg">
            <h3 className="text-xl font-bold text-green-800 mb-4">Ticket Generated Successfully!</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Ticket ID:</span>
                <span className="font-mono text-gray-900 bg-white px-3 py-1 rounded border border-green-300">
                  {generatedTicket.id}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">License Plate:</span>
                <span className="font-mono text-gray-900">{generatedTicket.licensePlate}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Vehicle Type:</span>
                <span className="text-gray-900">{generatedTicket.vehicleType}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Entry Time:</span>
                <span className="text-gray-900">{formatDateTime(generatedTicket.entryTime)}</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-green-700 font-medium">
              Please keep your Ticket ID for exit payment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
