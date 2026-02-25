import { useEffect, useState } from "react";
import api from "../API/api";

function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/events").then(res => setEvents(res.data));
  }, []);

  return (
    <div>
      <h2>All Events</h2>
      {events.map(event => (
        <div key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p>{event.venue}</p>
        </div>
      ))}
    </div>
  );
}

export default EventList;