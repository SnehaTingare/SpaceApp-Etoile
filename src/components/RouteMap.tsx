import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Route } from 'lucide-react';

interface RouteMapProps {
  tripData: any;
}

export default function RouteMap({ tripData }: RouteMapProps) {
  if (!tripData) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-50 to-green-50">
        <div className="text-center">
          <Navigation className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Start a chat to see your route map</p>
        </div>
      </div>
    );
  }

  const { route } = tripData;

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 to-green-50 p-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">Your Route</h2>
            <p className="text-blue-100">Optimized path for your journey</p>
          </div>

          <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 800 400">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>

                <motion.path
                  d="M 100,200 Q 250,100 400,150 T 700,200"
                  stroke="url(#routeGradient)"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />

                <motion.circle
                  cx="100"
                  cy="200"
                  r="12"
                  fill="#3B82F6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                />
                <motion.circle
                  cx="700"
                  cy="200"
                  r="12"
                  fill="#10B981"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2.3 }}
                />

                {route.waypoints?.map((_, index) => (
                  <motion.circle
                    key={index}
                    cx={250 + index * 200}
                    cy={index === 0 ? 100 : 150}
                    r="8"
                    fill="#F59E0B"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1 + index * 0.3 }}
                  />
                ))}
              </svg>

              <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-gray-700">{route.from}</span>
              </div>

              <div className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-green-600" />
                <span className="text-sm font-semibold text-gray-700">{route.to}</span>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 flex items-center space-x-3"
              >
                <div className="bg-blue-600 p-3 rounded-xl">
                  <Route className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Distance</p>
                  <p className="text-lg font-bold text-gray-800">{route.distance}</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 flex items-center space-x-3"
              >
                <div className="bg-green-600 p-3 rounded-xl">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Duration</p>
                  <p className="text-lg font-bold text-gray-800">{route.duration}</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 flex items-center space-x-3"
              >
                <div className="bg-orange-600 p-3 rounded-xl">
                  <Navigation className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Waypoints</p>
                  <p className="text-lg font-bold text-gray-800">{route.waypoints?.length || 0}</p>
                </div>
              </motion.div>
            </div>

            {route.waypoints && route.waypoints.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-4">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <MapPin className="w-5 h-5 text-orange-600 mr-2" />
                  Key Waypoints
                </h3>
                <div className="space-y-2">
                  {route.waypoints.map((waypoint: string, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center space-x-3 text-gray-700"
                    >
                      <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                      <span className="text-sm">{waypoint}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
