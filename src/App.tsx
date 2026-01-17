import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CallLogs from "./pages/CallLogs";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/call-logs" element={<CallLogs />} />
    </Routes>
  );
}

export default App;
