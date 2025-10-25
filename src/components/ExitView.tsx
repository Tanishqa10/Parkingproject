import { useState } from 'react';
import { LogOut, Receipt } from 'lucide-react';
import { Ticket } from '../types';
import { getTicket, removeTicket } from '../utils/storage';
import { calculateParkingFee, calculateDuration } from '../utils/parking';

export function ExitView() {
  const [ticketId, setTicketId] = useState('');
  const [foundTicket, setFoundTicket] = useState<Ticket | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [paid, setPaid] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!ticketId.trim()) {
      alert('Please enter a ticket ID');
      return;
    }

    const ticket = getTicket(ticketId.trim());

    if (ticket) {
      setFoundTicket(ticket);
      setNotFound(false);
      setPaid(false);
    } else {
      setFoundTicket(null);
      setNotFound(true);
      setPaid(false);
    }
  };

  const handlePayAndExit = () => {
    if (foundTicket) {
      removeTicket(foundTicket.id);
      setPaid(true);
      setTicketId('');

      setTimeout(() => {
        setFoundTicket(null);
        setPaid(false);
      }, 3000);
    }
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
          <LogOut className="w-8 h-8 text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-800">Exit - Check Out & Payment</h2>
        </div>

        <form onSubmit={handleLookup} className="space-y-6">
          <div>
            <label htmlFor="ticketId" className="block text-sm font-semibold text-gray-700 mb-2">
              Ticket ID
            </label>
            <input
              type="text"
              id="ticketId"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Enter ticket ID"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            Lookup Ticket
          </button>
        </form>

        {notFound && (
          <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
            <p className="text-red-700 font-semibold">Ticket not found. Please check the ID and try again.</p>
          </div>
        )}

        {foundTicket && !paid && (
          <div className="mt-8 space-y-6">
            <div className="p-6 bg-gray-50 border-2 border-gray-200 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Ticket Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-700">Ticket ID:</span>
                  <span className="font-mono text-gray-900">{foundTicket.id}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-700">License Plate:</span>
                  <span className="font-mono text-gray-900">{foundTicket.licensePlate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-700">Vehicle Type:</span>
                  <span className="text-gray-900">{foundTicket.vehicleType}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-700">Entry Time:</span>
                  <span className="text-gray-900">{formatDateTime(foundTicket.entryTime)}</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <Receipt className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-blue-800">Payment Summary</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-700">Parking Duration:</span>
                  <span className="text-gray-900 font-medium">{calculateDuration(foundTicket.entryTime)}</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t-2 border-blue-300">
                  <span className="font-bold text-gray-800 text-lg">Total Parking Fee:</span>
                  <span className="text-blue-600 font-bold text-2xl">
                    ${calculateParkingFee(foundTicket.entryTime).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handlePayAndExit}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg text-lg"
            >
              Pay and Exit
            </button>
          </div>
        )}

        {paid && (
          <div className="mt-6 p-6 bg-green-50 border-2 border-green-200 rounded-lg">
            <h3 className="text-xl font-bold text-green-800 mb-2">Payment Successful!</h3>
            <p className="text-green-700">Thank you for using our parking facility. Have a safe journey!</p>
          </div>
        )}
      </div>
    </div>
  );
}
