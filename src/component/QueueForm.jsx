import { useState } from "react";
import { FaUserPlus } from "react-icons/fa";
function QueueForm({ onAdd }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); //prevents default behanviour of state
    if (!name.trim() || !service.trim()) return
    onAdd({ name, service })
    setName('')
    setService('')
  };

  return (
    <>
      <form className="queue-form" onSubmit={handleSubmit}>
        <h2>Add to queue</h2>
        <div>
          <input
            type="text"
            placeholder="//write here"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>

        <div>
          <select value={service} onChange={(e) => setService(e.target.value)}>
            <option value="consultation">consultation</option>
            <option value="payment">payment</option>
            <option value="support">support</option>
          </select>
        </div>
        <button type="submit">
          <FaUserPlus />
          Add customer
        </button>
      </form>
    </>
  );
}

export default QueueForm;
