import { motion } from 'framer-motion';
import { Cloud, Droplets, Wind } from 'lucide-react';

interface WeatherProps {
  tripData: any;
}

export default function Weather({ tripData }: WeatherProps) {
  if (!tripData) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="text-center">
          <Cloud className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Start a chat to see weather forecasts</p>
        </div>
      </div>
    );
  }

  const { weather } = tripData;

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 to-cyan-50 p-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Weather Forecast</h2>
          <p className="text-gray-600">Conditions along your route</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {weather.map((forecast: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div
                className={`p-6 ${
                  forecast.condition === 'Sunny'
                    ? 'bg-gradient-to-br from-orange-400 to-yellow-300'
                    : forecast.condition === 'Light Rain'
                    ? 'bg-gradient-to-br from-blue-400 to-cyan-300'
                    : 'bg-gradient-to-br from-gray-400 to-blue-300'
                }`}
              >
                <div className="text-center">
                  <p className="text-white text-sm font-medium mb-2">{forecast.location}</p>
                  <div className="text-7xl mb-2">{forecast.icon}</div>
                  <p className="text-white text-lg font-semibold">{forecast.condition}</p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="bg-red-100 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Temperature</p>
                      <p className="text-lg font-bold text-gray-800">{forecast.temperature}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Droplets className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Humidity</p>
                      <p className="text-lg font-bold text-gray-800">{forecast.humidity}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  {forecast.condition === 'Light Rain' && (
                    <div className="bg-blue-50 rounded-xl p-3 flex items-start space-x-2">
                      <Droplets className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-blue-800">
                        Light rain expected. Carry rain protection.
                      </p>
                    </div>
                  )}
                  {forecast.condition === 'Sunny' && (
                    <div className="bg-orange-50 rounded-xl p-3 flex items-start space-x-2">
                      <svg className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                      </svg>
                      <p className="text-xs text-orange-800">
                        Clear sunny day. Perfect for travel!
                      </p>
                    </div>
                  )}
                  {forecast.condition === 'Partly Cloudy' && (
                    <div className="bg-gray-50 rounded-xl p-3 flex items-start space-x-2">
                      <Cloud className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-800">
                        Pleasant weather with some clouds.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {tripData.advisories && tripData.advisories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 bg-white rounded-3xl shadow-xl p-6"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Wind className="w-6 h-6 text-blue-600 mr-2" />
              Weather Advisories
            </h3>
            <div className="space-y-3">
              {tripData.advisories
                .filter((adv: any) => adv.type === 'weather')
                .map((advisory: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    className={`p-4 rounded-2xl flex items-start space-x-3 ${
                      advisory.severity === 'low'
                        ? 'bg-green-50 border border-green-200'
                        : advisory.severity === 'medium'
                        ? 'bg-yellow-50 border border-yellow-200'
                        : 'bg-red-50 border border-red-200'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        advisory.severity === 'low'
                          ? 'bg-green-200'
                          : advisory.severity === 'medium'
                          ? 'bg-yellow-200'
                          : 'bg-red-200'
                      }`}
                    >
                      <Droplets
                        className={`w-5 h-5 ${
                          advisory.severity === 'low'
                            ? 'text-green-700'
                            : advisory.severity === 'medium'
                            ? 'text-yellow-700'
                            : 'text-red-700'
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">{advisory.message}</p>
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
