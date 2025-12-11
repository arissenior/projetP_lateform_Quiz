import React, { useState } from 'react';
import { useQueue } from '../store/queueStore';
import { PlusCircle, UserPlus, Bell, SkipForward } from 'lucide-react';

const ManageQueue = () => {
  const { queue, addToQueue, removeFromQueue, callNext } = useQueue();
  const [newTicket, setNewTicket] = useState({
    service: 'regular',
    name: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToQueue({
      ...newTicket,
      number: Math.floor(Math.random() * 1000) + 1,
      waitTime: 0,
    });
    setNewTicket({ service: 'regular', name: '', phone: '' });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Add to Queue</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service Type
              </label>
              <select
                value={newTicket.service}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, service: e.target.value })
                }
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              >
                <option value="regular">Regular Service</option>
                <option value="express">Express Service</option>
                <option value="premium">Premium Service</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name (Optional)
              </label>
              <input
                type="text"
                value={newTicket.name}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, name: e.target.value })
                }
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone (Optional)
              </label>
              <input
                type="tel"
                value={newTicket.phone}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, phone: e.target.value })
                }
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              />
            </div>
          </div>
          <button
            type="submit"
            className="flex items-center justify-center w-full md:w-auto px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Add to Queue
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Current Queue</h2>
          <button
            onClick={callNext}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            <SkipForward className="w-5 h-5 mr-2" />
            Call Next
          </button>
        </div>

        <div className="divide-y">
          {queue.map((ticket) => (
            <div
              key={ticket.id}
              className="py-4 flex items-center justify-between"
            >
              <div>
                <span className="text-lg font-semibold text-gray-900">
                  #{ticket.number}
                </span>
                <p className="text-sm text-gray-600">{ticket.service}</p>
                {ticket.name && (
                  <p className="text-sm text-gray-500">{ticket.name}</p>
                )}
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => removeFromQueue(ticket.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
                {ticket.phone && (
                  <button className="text-primary hover:text-primary/80">
                    <Bell className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {queue.length === 0 && (
            <p className="text-center text-gray-500 py-4">Queue is empty</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageQueue;