import { useEffect, useState } from 'react';
import { getLogs } from '../services/api';

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await getLogs(200);
      setLogs(response.data);
    } catch (error) {
      console.error('Error fetching logs:', error);
      alert('Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Activity Logs</h1>
        <p className="mt-2 text-gray-600">View all system activities and operations</p>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {logs.length === 0 ? (
            <li className="px-6 py-8 text-center text-gray-500">No logs found</li>
          ) : (
            logs.map((log) => (
              <li key={log.id} className="px-6 py-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <p className="text-sm font-medium text-gray-900">{log.action}</p>
                      <span className="ml-2 text-xs text-gray-500">
                        by {log.user.name} ({log.user.email})
                      </span>
                    </div>
                    {log.details && (
                      <p className="mt-1 text-sm text-gray-600">{log.details}</p>
                    )}
                    <p className="mt-1 text-xs text-gray-400">
                      {formatDate(log.createdAt)}
                    </p>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default Logs;

