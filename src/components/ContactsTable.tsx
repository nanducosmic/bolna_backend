import React from "react";

/* ========= Helpers ========= */
const formatDateTime = (date?: string) => {
  if (!date) return "-";
  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    hour12: true,
  });
};

const statusLabel = (status: string) => {
  switch (status) {
    case "connected":
      return "Connected";
    case "initiated":
      return "Pending";
    case "not_connected":
      return "Not Connected";
    case "failed":
      return "Failed";
    default:
      return status;
  }
};

const statusColor = (status: string) => {
  switch (status) {
    case "connected":
      return "text-green-600";
    case "not_connected":
    case "failed":
      return "text-red-600";
    default:
      return "text-yellow-600";
  }
};

/* ========= Types ========= */
interface ContactSummary {
  phone: string;
  totalCalls: number;
  lastStatus: "initiated" | "connected" | "not_connected" | "failed";
  lastCalledAt: string;
}

interface ContactsProps {
  contacts: ContactSummary[];
}

/* ========= Component ========= */
const ContactsTable: React.FC<ContactsProps> = ({ contacts }) => {
  return (
    <div className="bg-white shadow rounded overflow-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 text-left">Phone</th>
            <th className="py-2 px-4 text-center">Total Calls</th>
            <th className="py-2 px-4 text-center">Last Status</th>
            <th className="py-2 px-4 text-left">Last Called</th>
          </tr>
        </thead>

        <tbody>
          {contacts.length === 0 && (
            <tr>
              <td colSpan={4} className="py-4 text-center text-gray-500">
                No call activity yet
              </td>
            </tr>
          )}

          {contacts.map((c) => (
            <tr key={c.phone} className="border-t hover:bg-gray-50">
              <td className="py-2 px-4">{c.phone}</td>

              <td className="py-2 px-4 text-center font-semibold">
                {c.totalCalls}
              </td>

              <td
                className={`py-2 px-4 text-center font-medium ${statusColor(
                  c.lastStatus
                )}`}
              >
                {statusLabel(c.lastStatus)}
              </td>

              <td className="py-2 px-4 text-gray-600">
                {formatDateTime(c.lastCalledAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactsTable;
