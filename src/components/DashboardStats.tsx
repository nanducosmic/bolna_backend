import React from "react";

interface StatsProps {
  total: number;
  connected: number;
  notConnected: number;
  initiated: number;
}

const DashboardStats: React.FC<StatsProps> = ({ total, connected, notConnected, initiated }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gradient-to-r from-slate-400 to-slate-600 text-white p-4 rounded shadow">
        <h2 className="text-sm font-medium">Total</h2>
        <p className="text-2xl font-bold">{total}</p>
      </div>
      <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-4 rounded shadow">
        <h2 className="text-sm font-medium">Connected</h2>
        <p className="text-2xl font-bold">{connected}</p>
      </div>
      <div className="bg-gradient-to-r from-red-400 to-red-600 text-white p-4 rounded shadow">
        <h2 className="text-sm font-medium">Not Connected</h2>
        <p className="text-2xl font-bold">{notConnected}</p>
      </div>
      <div className="bg-gradient-to-r from-indigo-400 to-indigo-600 text-white p-4 rounded shadow">
        <h2 className="text-sm font-medium">Initiated</h2>
        <p className="text-2xl font-bold">{initiated}</p>
      </div>
    </div>
  );
};

export default DashboardStats;
