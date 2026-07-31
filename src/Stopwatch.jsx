import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [running]);

  const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0") +
      ":" +
      String(milliseconds).padStart(2, "0")
    );
  };

  return (
    <>
      <div className="navbar">
        <h1>Clock Hub</h1>

        <div className="nav">
          <Link to="/">
            <h2>Home</h2>
          </Link>

          <h2>Stopwatch</h2>
        </div>
      </div>

      <div className="main">
        <h1>Stopwatch</h1>

        <h2 style={{ fontSize: "40px" }}>{formatTime()}</h2>

        <button onClick={() => setRunning(true)}>Start</button>

        <button onClick={() => setRunning(false)}>Stop</button>

        <button
          onClick={() => {
            setRunning(false);
            setTime(0);
          }}
        >
          Reset
        </button>
      </div>
    </>
  );
}

export default Stopwatch;