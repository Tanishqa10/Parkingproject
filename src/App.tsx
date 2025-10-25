import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { EntranceView } from './components/EntranceView';
import { ExitView } from './components/ExitView';

type View = 'entrance' | 'exit';

function App() {
  const [currentView, setCurrentView] = useState<View>('entrance');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Parking Lot Ticket System</h1>
          <p className="text-gray-600">Manage vehicle entry and exit efficiently</p>
        </header>

        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => setCurrentView('entrance')}
            className={`px-6 py-3 rounded-lg font-semibold transition duration-200 ${
              currentView === 'entrance'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            Entrance
          </button>
          <button
            onClick={() => setCurrentView('exit')}
            className={`px-6 py-3 rounded-lg font-semibold transition duration-200 ${
              currentView === 'exit'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            Exit
          </button>
        </div>

        <div className="flex justify-center items-center gap-2 mb-8">
          <div className="h-px w-16 bg-gray-300"></div>
          <ArrowLeftRight className="w-5 h-5 text-gray-400" />
          <div className="h-px w-16 bg-gray-300"></div>
        </div>

        {currentView === 'entrance' ? <EntranceView /> : <ExitView />}
      </div>
    </div>
  );
}

export default App;
