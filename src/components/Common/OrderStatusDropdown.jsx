import { useState } from "react";
import "../../index.css";
const ORDER_STATUSES = [
  "pending",
  "accepted",
  "processing",
  "delivered",
  "cancelled",
];

export default function OrderStatusDropdown({ currentStatus, handleChange }) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  return (
    <div className="relative inline-block">
      <select
        value={status}
        disabled={loading}
        onChange={(e) => {
          setStatus(e.target.value);
          handleChange(e);
        }}
        className="order-status-dropdown"
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>
            {loading && s === status ? "Updating..." : s}
          </option>
        ))}
      </select>

      {/* Optional small loading spinner (only when updating) */}
      {loading && (
        <div className="absolute right-2 top-1/2 -translate-y-1/2">
          <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}
