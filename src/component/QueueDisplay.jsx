import React from "react";

function QueueDisplay({ queue, onUpdateStatus, onRemove }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "bg-yellow-200 text-yellow-800";
      case "serving":
        return "bg-green-200 text-green-800";
      case "served":
        return "bg-gray-200 text-gray-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div className="queue-display">
      <h2>Current Queue</h2>
      {queue.length === 0 ? (
        <p className="empty-queue">No customer data</p>
      ) : (
        <div className="queue-list">
          {queue.map((customer) => (
            <div className="queue-item" key={customer.id}>
              <div className="customer-info">
                <h3>{customer.name}</h3>
                <p>{customer.service}</p>
                <span
                  ClassName="status"
                  style={{ color: getStatusColor(customer.status) }}
                >
                  {customer.status}
                </span>
              </div>
              <div className="actions">
                {
                  customer.status === "waiting" && (
                    <button className="serve-btn"
                    onClick={() => onUpdateStatus(customer.id, "serving")}>
                      Serve
                    </button>
                )}
                {
                  customer.status === "serving" && (
                    <button className="complete-btn"
                    onClick={() => onUpdateStatus(customer.id, "completed")}>
                      Serve
                    </button>
                )}
                <button 
                className="remove-btn" 
                onClick={() => onRemove(customer.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QueueDisplay;
