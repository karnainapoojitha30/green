import React, { useState, useEffect } from "react";
import "./WaterReminder.css";

function WaterReminder() {
  const [plantName, setPlantName] = useState("");
  const [time, setTime] = useState("");
  const [reminders, setReminders] = useState([]);

  const addReminder = () => {
    if (plantName && time) {
      setReminders([...reminders, { plantName, time }]);
      setPlantName("");
      setTime("");
    }
  };

  // Check every minute
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);

      reminders.forEach((reminder) => {
        if (reminder.time === currentTime) {
          alert(`💧 Time to water your ${reminder.plantName}!`);
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [reminders]);

  return (
    <div className="reminder-container">
      <h1>💧 Water Reminder</h1>

      <div className="reminder-form">
        <input
          type="text"
          placeholder="Enter Plant Name"
          value={plantName}
          onChange={(e) => setPlantName(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button onClick={addReminder}>Add Reminder</button>
      </div>

      <div className="reminder-list">
        {reminders.map((reminder, index) => (
          <div key={index} className="reminder-card">
            <h3>{reminder.plantName}</h3>
            <p>⏰ {reminder.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WaterReminder;