import { useState } from "react";
import "./App.css";
import QueueForm from "./component/QueueForm";
import QueueDisplay from "./component/QueueDisplay";
function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    setQueue([...queue, {...customer, id: Date.now(), 
      status: "waiting"}]);
  };

  const updateStatus = (id, newStatus) => {
    setQueue(queue.map(customer => 
      customer.id == id ? {...customer, status: newStatus} : customer
    ));
  };
  const removeFromQueue = (id) => {
    setQueue(queue.filter(customer => customer.id != id))
  };

  return (
    <>
      <header>
        <h1 className="text-blue-600 dark:text-sky-400">
          {" "}
          Queue Management System{" "}
        </h1>
        <p>Manage your customers effeciently</p>
      </header>
      <main>
        <QueueForm onAdd={addToQueue}/>
        <QueueDisplay
        queue={queue}
        onUpdateStatus={updateStatus}
        onRemove={removeFromQueue}
        />
      </main>
    </>
  );
}

export default App;
