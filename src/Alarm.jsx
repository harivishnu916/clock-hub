import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const audio = new Audio("/alarm.wav");

function Alarm() {
  const [alarm, setAlarm] = useState("");
  const [alarms, setAlarms] = useState([]);
  const [editId, setEditId] = useState(null);

  const addAlarm = () => {
    if (alarm === "") {
      alert("Please select a time");
      return;
    }

    if (editId) {
      setAlarms(
        alarms.map((item) =>
          item.id === editId
            ? { ...item, time: alarm }
            : item
        )
      );
      setEditId(null);
    } else {
      const newAlarm = {
        id: Date.now(),
        time: alarm,
      };

      setAlarms((prev) => [...prev, newAlarm]);
    }

    setAlarm("");
  };

  const editAlarm = (item) => {
    setAlarm(item.time);
    setEditId(item.id);
  };

  const deleteAlarm = (id) => {
    setAlarms((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      const currentTime =
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0");

      alarms.forEach((item) => {
        if (item.time === currentTime) {
          audio.currentTime = 0;

          audio.play().catch((err) => console.log(err));

          alert(`⏰ Alarm: ${item.time}`);

          deleteAlarm(item.id);
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [alarms]);

  return (
    <>
      <div className="navbar">
        <h1>Clock Hub</h1>

        <div className="nav">
          <Link to="/">
            <h2>Home</h2>
          </Link>

          <h2>Alarm</h2>
        </div>
      </div>

      <div className="main">
        <h1>Alarm</h1>

        <input
          type="time"
          value={alarm}
          onChange={(e) => setAlarm(e.target.value)}
        />

        <button onClick={addAlarm}>
          {editId ? "Update Alarm" : "Add Alarm"}
        </button>

        <h2>My Alarms</h2>

        {alarms.length === 0 ? (
          <p>No alarms added</p>
        ) : (
          alarms.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "350px",
                margin: "10px 0",
                border: "1px solid gray",
                padding: "10px",
                borderRadius: "8px",
              }}
            >
              <h3>{item.time}</h3>

              <div>
                <button
                  onClick={() => editAlarm(item)}
                  style={{ marginRight: "10px" }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteAlarm(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Alarm;