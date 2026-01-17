import React from "react";

const Topbar: React.FC = () => {
  return (
    <div className="w-full bg-white shadow p-4 flex justify-between items-center">
      <h2 className="text-xl font-bold">Admin Dashboard</h2>
      <span className="text-gray-600">Demo Mode</span>
    </div>
  );
};

export default Topbar;
