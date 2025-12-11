import React from 'react';
import { Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useQueue } from '../store/queueStore';

const Dashboard = () => {
  const { queue, servedToday, averageWaitTime } = useQueue();

  const stats = [
    {
      label: 'In Queue',
      value: queue.length,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Served Today',
      value: servedToday,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Average Wait',
      value: `${averageWaitTime} min`,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      label: 'Alerts',
      value: '0',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`${stat.bgColor} p-3 rounded-full`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Queue</h2>
          {queue.length > 0 ? (
            <div className="divide-y">
              {queue.map((ticket, index) => (
                <div key={ticket.id} className="py-4 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-900">
                      Ticket #{ticket.number}
                    </span>
                    <p className="text-sm text-gray-500">{ticket.service}</p>
                  </div>
                  <div className="text-sm text-gray-500">
                    Waiting: {ticket.waitTime} min
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No customers in queue</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;