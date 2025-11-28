import React, { useCallback, useState } from "react";
import EventCard from "./EventCard";

function EventPage() {
  const [count, setCount] = useState(0);

  // Memoized callback
  const handleBookEvent = useCallback((eventName) => {
    console.log(Booking Event: ${eventName});
  }, []);

  console.log("Parent Rendered");

  return (
    <div>
      <h2>Event Booking</h2>
      <button onClick={() => setCount(count + 1)}>
        Re-render Parent ({count})
      </button>

      <EventCard
        eventName="Music Concert"
        onBook={handleBookEvent}
      />

      <EventCard
        eventName="Tech Conference"
        onBook={handleBookEvent}
      />
    </div>
  );
}

export default EventPage;