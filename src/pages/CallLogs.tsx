import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getCallLogs } from "../services/api";




const formatDateTime = (date: string) => {
  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    hour12: true,
  });
};

const CallLogs = () => {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await getCallLogs();
        setLogs(res.data);
      } catch (error) {
        console.error("Failed to fetch call logs:", error);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <div className="p-4 md:p-6">
          <h2 className="text-xl font-semibold mb-4">Call Logs</h2>

          <div className="bg-white rounded shadow overflow-auto">
            <table className="w-full text-sm min-w-[600px] md:min-w-full table-auto">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">Phone</th>
                  <th className="p-2 text-left">Status</th>
                  <th className="p-2 text-left">Time</th>
                </tr>
              </thead>
              <tbody>
                {logs.length > 0 ? (
                  logs.map((log) => (
                    <tr key={log._id} className="border-t">
                      <td className="p-2">{log.phone}</td>
                      <td className="p-2 capitalize">{log.status}</td>
                      <td className="p-2">
                        {formatDateTime(log.createdAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="p-4 text-center text-gray-500">
                      No call logs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallLogs;
