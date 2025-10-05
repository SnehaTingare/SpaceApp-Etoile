import { motion } from 'framer-motion';
import { Coffee, Utensils, Fuel, Hotel, Star, MapPin } from 'lucide-react';

interface StopsAndStaysProps {
  tripData: any;
}

export default function StopsAndStays({ tripData }: StopsAndStaysProps) {
  if (!tripData) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="text-center">
          <Utensils className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Start a chat to see recommendations</p>
        </div>
      </div>
    );
  }

  const { stops, stays } = tripData;

  const getStopIcon = (type: string) => {
    switch (type) {
      case 'restaurant':
        return <Utensils className="w-6 h-6" />;
      case 'cafe':
        return <Coffee className="w-6 h-6" />;
      case 'fuel':
        return <Fuel className="w-6 h-6" />;
      default:
        return <MapPin className="w-6 h-6" />;
    }
  };

  const getStopColor = (type: string) => {
    switch (type) {
      case 'restaurant':
        return 'from-orange-500 to-red-500';
      case 'cafe':
        return 'from-amber-500 to-orange-500';
      case 'fuel':
        return 'from-blue-500 to-cyan-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="h-full bg-gradient-to-br from-orange-50 to-pink-50 p-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto space-y-8"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Recommended Stops</h2>
          <p className="text-gray-600">Great places along your route</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stops.map((stop: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer"
            >
              <div className={`bg-gradient-to-r ${getStopColor(stop.type)} p-6 text-white`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur-sm">
                    {getStopIcon(stop.type)}
                  </div>
                  <div className="flex items-center space-x-1 bg-white bg-opacity-20 px-3 py-1 rounded-full backdrop-blur-sm">
                    <Star className="w-4 h-4 fill-current text-yellow-300" />
                    <span className="text-sm font-semibold">{stop.rating}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{stop.name}</h3>
                <p className="text-sm text-white text-opacity-90 capitalize">{stop.type}</p>
              </div>

              <div className="p-6">
                <p className="text-gray-700 text-sm mb-4">{stop.description}</p>
                <div className="flex items-center text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{stop.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {stays && stays.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Accommodation Options</h2>
              <p className="text-gray-600">Comfortable stays for your journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stays.map((stay: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer"
                >
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur-sm">
                        <Hotel className="w-6 h-6" />
                      </div>
                      <div className="flex items-center space-x-1 bg-white bg-opacity-20 px-3 py-1 rounded-full backdrop-blur-sm">
                        <Star className="w-4 h-4 fill-current text-yellow-300" />
                        <span className="text-sm font-semibold">{stay.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{stay.name}</h3>
                    <p className="text-lg font-semibold text-white text-opacity-90">{stay.price}</p>
                  </div>

                  <div className="p-6">
                    <p className="text-gray-700 text-sm">{stay.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl shadow-xl p-6 text-white"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur-sm">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">Pro Tip</h3>
              <p className="text-sm text-white text-opacity-90">
                Book stops in advance during peak travel seasons. Most restaurants accept reservations via phone or online.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
