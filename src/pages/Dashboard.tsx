import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardStats from "../components/DashboardStats";
import ContactsTable from "../components/ContactsTable";
import {
  getDashboardStats,
  getContactsSummary,
  initiateCalls,
  saveAgent,
  getAgent,
  importContacts,
  getCallStats,
} from "../services/api";

interface PhoneStats {
  initiated: number;
  connected: number;
  not_connected: number; // backend naming
  failed: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    connected: 0,
    notConnected: 0,
    initiated: 0,
  });

  const [phoneStats, setPhoneStats] = useState<PhoneStats>({
    initiated: 0,
    connected: 0,
    not_connected: 0,
    failed: 0,
  });

  const [contacts, setContacts] = useState<any[]>([]);
  const [aiPrompt, setAiPrompt] = useState("");
  const [contactsInput, setContactsInput] = useState("");
  const [showAIModal, setShowAIModal] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ========= Loaders ========= */
  const loadPhoneStats = async () => {
    try {
      const res = await getCallStats();
      setPhoneStats(res.data);
    } catch (error) {
      console.error("Failed to load phone stats:", error);
    }
  };

  const loadStats = async () => {
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
    }
  };

  const loadContacts = async () => {
    try {
      const res = await getContactsSummary();
      setContacts(res.data);
    } catch (error) {
      console.error("Failed to load contacts", error);
    }
  };

  const loadAgent = async () => {
    try {
      const res = await getAgent();
      if (res.data?.prompt) setAiPrompt(res.data.prompt);
    } catch (error) {
      console.error("Failed to load agent", error);
    }
  };

  /* ========= Train AI ========= */
  const handleTrainAI = async () => {
    if (!aiPrompt.trim()) return alert("Enter AI prompt");

    try {
      await saveAgent({ name: "Main AI Agent", prompt: aiPrompt });
      setShowAIModal(false);
      loadAgent();
    } catch (error) {
      console.error("Failed to save agent:", error);
      alert("Failed to save AI prompt");
    }
  };

  /* ========= Import Contacts ========= */
  const handleImportContacts = async () => {
    if (!contactsInput.trim()) return alert("Enter at least one phone number");

    try {
      const res = await importContacts(contactsInput);
      alert(`${res.data.insertedCount} contacts imported successfully`);
      setContactsInput("");
      loadContacts();
    } catch (error: any) {
      alert("Import failed: " + (error.response?.data?.message || error.message));
    }
  };

  /* ========= Initiate Calls ========= */
  const handleInitiateCalls = async () => {
    if (!aiPrompt.trim()) return alert("Train AI first before initiating calls");

    try {
      setLoading(true);
      await initiateCalls({ prompt: aiPrompt });
      alert("Calls initiated successfully");
      loadStats();
      loadContacts();
      loadPhoneStats();
    } catch (error) {
      console.error("Call initiation error:", error);
      alert("Failed to initiate calls");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
    loadContacts();
    loadAgent();
    loadPhoneStats();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <div className="p-4 md:p-6 space-y-6 overflow-auto">
          {/* ACTION CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Train AI */}
            <div className="bg-white rounded shadow p-4 flex flex-col">
              <button
                onClick={() => setShowAIModal(true)}
                className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700 mb-3"
              >
                Train AI
              </button>
              {aiPrompt && (
                <div className="bg-gray-100 p-3 rounded border overflow-auto max-h-40">
                  <h4 className="font-semibold mb-1">Current Prompt</h4>
                  <p className="whitespace-pre-wrap text-sm">{aiPrompt}</p>
                </div>
              )}
            </div>

            {/* Import Contacts */}
            <div className="bg-white rounded shadow p-4 flex flex-col">
              <h3 className="font-semibold mb-2">Import Contacts</h3>
              <textarea
                value={contactsInput}
                onChange={(e) => setContactsInput(e.target.value)}
                className="border p-2 rounded resize-none h-32 mb-2 w-full"
                placeholder="Paste phone numbers..."
              />
              <button
                onClick={handleImportContacts}
                className="bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 mt-auto"
              >
                Import
              </button>
            </div>

            {/* Initiate Calls */}
            <div className="bg-white rounded shadow p-4 flex flex-col">
              <h3 className="font-semibold mb-2">Call Actions</h3>
              <button
                onClick={handleInitiateCalls}
                disabled={loading}
                className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 mt-auto disabled:opacity-50"
              >
                {loading ? "Initiating..." : "Initiate Calls"}
              </button>
            </div>
          </div>

          {/* Dashboard Stats */}
          <DashboardStats
            total={
              phoneStats.initiated +
              phoneStats.connected +
              phoneStats.not_connected +
              phoneStats.failed
            }
            connected={phoneStats.connected}
            notConnected={phoneStats.not_connected}
            initiated={phoneStats.initiated}
          />

          {/* Contacts Table */}
          <ContactsTable contacts={contacts} />
        </div>
      </div>

      {/* AI Modal */}
      {showAIModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start p-4 md:p-6">
          <div className="bg-white rounded shadow-lg w-full max-w-4xl mt-10 p-6">
            <h2 className="text-xl font-bold mb-4">Train AI Agent</h2>
            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="border w-full p-3 rounded h-64 resize-none mb-4"
              placeholder="Type AI prompt here..."
            />
            <div className="flex flex-col md:flex-row justify-end gap-2">
              <button
                onClick={() => setShowAIModal(false)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleTrainAI}
                className="bg-purple-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
