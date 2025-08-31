
import { useState } from 'react';
import { events as initialEvents, EventData } from './assets/types';
import './App.css';
import './colors.css';
import CalendarTable from './CalendarTable';
import AddEventPopup from './AddEventPopup';

function App() {
  const [events, setEvents] = useState<EventData[]>(initialEvents);
  const [showPopup, setShowPopup] = useState(false);

  // Families for the popup
  const families = ['Grossnass'];

  const handleAddEvent = (event: EventData) => {
    setEvents([...events, event]);
    setShowPopup(false);
  };

  return (
    <>
      <div className='tableWrapper'>
        <div className='header'>
          <button onClick={() => setShowPopup(true)}>+</button>
          <h1>לוח תמיד</h1>
        </div>
        <CalendarTable events={events} />
      </div>
      {showPopup && (
        <AddEventPopup
          onSave={handleAddEvent}
          onClose={() => setShowPopup(false)}
          families={families}
        />
      )}
    </>
  );
}

export default App
