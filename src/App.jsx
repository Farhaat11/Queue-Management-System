import { useState } from "react";
import "./App.css";
import QueueForm from "./component/QueueForm";
function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    //add data to queue
  };

  const updateStatus = (id, newStatus) => {
    //change data to queue
  };
  const removeFromQueue = (id) => {
    //remove data sto queue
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
        <QueueForm />
      </main>
    </>
  );
}

export default App;
