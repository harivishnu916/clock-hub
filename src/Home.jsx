import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <>
      <div className="navbar">
        <h1>Clock Hub</h1>

        <div className="nav">
          <Link to="/">
            <h2>Home</h2>
          </Link>

          <Link to="/alarm">
            <h2>Alarm</h2>
          </Link>

      <Link to="/stopwatch">
  <h2>Stopwatch</h2>
</Link>
    
        </div>
      </div>

      <div className="main">
        <h4>
          {days[time.getDay()]}, {time.getDate()}{" "}
          {months[time.getMonth()]} {time.getFullYear()}
        </h4>

        <h1>
          {time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: !is24Hour,
          })}
        </h1>

        <button onClick={() => setIs24Hour(!is24Hour)}>
          {is24Hour ? "12 Hour" : "24 Hour"}
        </button>
      </div>
    </>
  );
}

export default Home;