import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-60 bg-gray-900 text-white p-4">
      <h2 className="font-bold mb-6">Admin</h2>

      <nav className="space-y-3">
        <Link to="/" className="block hover:text-purple-400">
          Dashboard
        </Link>

        <Link to="/call-logs" className="block hover:text-purple-400">
          Call Logs
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
