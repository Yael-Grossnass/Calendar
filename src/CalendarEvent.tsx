import './calendarevent.css';

interface EventProps {
  title: string;
}

const CalendarEvent: React.FC<EventProps> = ({ title }) => {
  return (
    <div className="event">
      {title}
    </div>
  );
};

export default CalendarEvent;
