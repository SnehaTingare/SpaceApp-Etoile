import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Lightbulb, TrendingUp } from 'lucide-react';

interface SummaryProps {
  tripData: any;
}

export default function Summary({ tripData }: SummaryProps) {
  if (!tripData) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-green-50 to-teal-50">
        <div className="text-center">
          <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Start a chat to see your trip summary</p>
        </div>
      </div>
    );
  }

  const { summary, advisories } = tripData;

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'safe':
        return {
          icon: <CheckCircle className="w-16 h-16" />,
          color: 'from-green-500 to-emerald-500',
          bgColor: 'from-green-50 to-emerald-50',
          textColor: 'text-green-700',
          borderColor: 'border-green-200'
        };
      case 'caution':
        return {
          icon: <AlertTriangle className="w-16 h-16" />,
          color: 'from-yellow-500 to-orange-500',
          bgColor: 'from-yellow-50 to-orange-50',
          textColor: 'text-yellow-700',
          borderColor: 'border-yellow-200'
        };
      case 'avoid':
        return {
          icon: <XCircle className="w-16 h-16" />,
          color: 'from-red-500 to-pink-500',
          bgColor: 'from-red-50 to-pink-50',
          textColor: 'text-red-700',
          borderColor: 'border-red-200'
        };
      default:
        return {
          icon: <CheckCircle className="w-16 h-16" />,
          color: 'from-green-500 to-emerald-500',
          bgColor: 'from-green-50 to-emerald-50',
          textColor: 'text-green-700',
          borderColor: 'border-green-200'
        };
    }
  };

  const statusConfig = getStatusConfig(summary.status);

  return (
    <div className={`h-full bg-gradient-to-br ${statusConfig.bgColor} p-6 overflow-y-auto`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto space-y-6"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className={`bg-gradient-to-r ${statusConfig.color} p-8 text-white text-center`}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              className="mb-4 flex justify-center"
            >
              {statusConfig.icon}
            </motion.div>
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-3xl font-bold mb-2"
            >
              {summary.recommendation}
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-white text-opacity-90"
            >
              Trip Decision Report
            </motion.p>
          </div>

          <div className="p-8">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className={`bg-gradient-to-r ${statusConfig.bgColor} border ${statusConfig.borderColor} rounded-2xl p-6 mb-6`}
            >
              <p className={`text-lg ${statusConfig.textColor} leading-relaxed`}>
                {summary.message}
              </p>
            </motion.div>

            {summary.tips && summary.tips.length > 0 && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Lightbulb className="w-6 h-6 text-yellow-500 mr-2" />
                  Travel Tips
                </h3>
                <div className="space-y-3">
                  {summary.tips.map((tip: string, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      className="flex items-start space-x-3 bg-gray-50 rounded-2xl p-4"
                    >
                      <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-gray-700 flex-1">{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {advisories && advisories.length > 0 && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <AlertTriangle className="w-6 h-6 text-orange-500 mr-2" />
              All Advisories
            </h3>
            <div className="space-y-4">
              {advisories.map((advisory: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  className={`p-5 rounded-2xl flex items-start space-x-4 ${
                    advisory.severity === 'low'
                      ? 'bg-green-50 border border-green-200'
                      : advisory.severity === 'medium'
                      ? 'bg-yellow-50 border border-yellow-200'
                      : 'bg-red-50 border border-red-200'
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl ${
                      advisory.severity === 'low'
                        ? 'bg-green-200'
                        : advisory.severity === 'medium'
                        ? 'bg-yellow-200'
                        : 'bg-red-200'
                    }`}
                  >
                    {advisory.type === 'weather' ? (
                      <svg
                        className={`w-6 h-6 ${
                          advisory.severity === 'low'
                            ? 'text-green-700'
                            : advisory.severity === 'medium'
                            ? 'text-yellow-700'
                            : 'text-red-700'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
                      </svg>
                    ) : (
                      <svg
                        className={`w-6 h-6 ${
                          advisory.severity === 'low'
                            ? 'text-green-700'
                            : advisory.severity === 'medium'
                            ? 'text-yellow-700'
                            : 'text-red-700'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                        <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-xs font-semibold uppercase px-3 py-1 rounded-full ${
                          advisory.severity === 'low'
                            ? 'bg-green-200 text-green-800'
                            : advisory.severity === 'medium'
                            ? 'bg-yellow-200 text-yellow-800'
                            : 'bg-red-200 text-red-800'
                        }`}
                      >
                        {advisory.type} - {advisory.severity}
                      </span>
                    </div>
                    <p className="text-gray-700">{advisory.message}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl shadow-xl p-6 text-white text-center"
        >
          <p className="text-sm mb-2">Powered by TripWise AI</p>
          <p className="text-xs text-white text-opacity-75">
            This summary is based on real-time data and predictive analysis. Always check local conditions before travel.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
