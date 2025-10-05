import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Map, Cloud, Coffee, FileText } from 'lucide-react';
import ChatBot from './components/ChatBot';
import RouteMap from './components/RouteMap';
import Weather from './components/Weather';
import StopsAndStays from './components/StopsAndStays';
import Summary from './components/Summary';

type TabType = 'chat' | 'map' | 'weather' | 'stops' | 'summary';

interface Tab {
  id: TabType;
  label: string;
  icon: React.ReactNode;
}

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [tripData, setTripData] = useState<any>(null);

  const tabs: Tab[] = [
    { id: 'chat', label: 'ChatBot', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'map', label: 'Route Map', icon: <Map className="w-5 h-5" /> },
    { id: 'weather', label: 'Weather', icon: <Cloud className="w-5 h-5" /> },
    { id: 'stops', label: 'Stops & Stays', icon: <Coffee className="w-5 h-5" /> },
    { id: 'summary', label: 'Summary', icon: <FileText className="w-5 h-5" /> },
  ];

  const handleTripDataReceived = (data: any) => {
    setTripData(data);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatBot onTripDataReceived={handleTripDataReceived} />;
      case 'map':
        return <RouteMap tripData={tripData} />;
      case 'weather':
        return <Weather tripData={tripData} />;
      case 'stops':
        return <StopsAndStays tripData={tripData} />;
      case 'summary':
        return <Summary tripData={tripData} />;
      default:
        return <ChatBot onTripDataReceived={handleTripDataReceived} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-3xl font-bold"
              >
                TripWise AI
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-blue-100 text-sm"
              >
                Plan Smarter, Travel Safer
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full"
            >
              <p className="text-sm font-medium">Intelligent Trip Planner</p>
            </motion.div>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center space-x-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-600"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-gray-200 py-3">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-600">
            Made with care for smarter travel decisions
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
