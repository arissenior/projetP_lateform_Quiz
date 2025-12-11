import React from 'react';
import { useQueue } from '../store/queueStore';

const Settings = () => {
  const { settings, updateSettings } = useQueue();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Queue Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Maximum Queue Size
                </label>
                <input
                  type="number"
                  value={settings.maxQueueSize}
                  onChange={(e) =>
                    updateSettings({ maxQueueSize: parseInt(e.target.value) })
                  }
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Default Service Time (minutes)
                </label>
                <input
                  type="number"
                  value={settings.defaultServiceTime}
                  onChange={(e) =>
                    updateSettings({ defaultServiceTime: parseInt(e.target.value) })
                  }
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Notification Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="smsNotifications"
                  checked={settings.smsNotifications}
                  onChange={(e) =>
                    updateSettings({ smsNotifications: e.target.checked })
                  }
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label
                  htmlFor="smsNotifications"
                  className="ml-2 block text-sm text-gray-900"
                >
                  Enable SMS notifications
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="soundNotifications"
                  checked={settings.soundNotifications}
                  onChange={(e) =>
                    updateSettings({ soundNotifications: e.target.checked })
                  }
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label
                  htmlFor="soundNotifications"
                  className="ml-2 block text-sm text-gray-900"
                >
                  Enable sound notifications
                </label>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Display Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Display Refresh Rate (seconds)
                </label>
                <input
                  type="number"
                  value={settings.displayRefreshRate}
                  onChange={(e) =>
                    updateSettings({ displayRefreshRate: parseInt(e.target.value) })
                  }
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="showEstimatedWaitTime"
                  checked={settings.showEstimatedWaitTime}
                  onChange={(e) =>
                    updateSettings({ showEstimatedWaitTime: e.target.checked })
                  }
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label
                  htmlFor="showEstimatedWaitTime"
                  className="ml-2 block text-sm text-gray-900"
                >
                  Show estimated wait times
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;