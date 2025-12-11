import React from 'react';
import { useQueue } from '../store/queueStore';

const QueueDisplay = () => {
  const { queue, currentlyServing } = useQueue();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Now Serving</h2>
          {currentlyServing ? (
            <div className="text-center py-8">
              <span className="text-5xl font-bold text-primary">
                {currentlyServing.number}
              </span>
              <p className="text-gray-600 mt-2">{currentlyServing.service}</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No ticket currently being served</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Next in Line</h2>
          <div className="space-y-4">
            {queue.slice(0, 5).map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <span className="text-2xl font-semibold text-gray-900">
                  #{ticket.number}
                </span>
                <span className="text-gray-600">{ticket.service}</span>
              </div>
            ))}
            {queue.length === 0 && (
              <p className="text-center text-gray-500 py-4">Queue is empty</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Estimated Wait Times
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">Regular Service</p>
            <p className="text-2xl font-bold text-green-600">~10 min</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Express Service</p>
            <p className="text-2xl font-bold text-blue-600">~5 min</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">Premium Service</p>
            <p className="text-2xl font-bold text-purple-600">~3 min</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueueDisplay;