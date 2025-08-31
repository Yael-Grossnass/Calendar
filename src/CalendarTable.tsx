import React from 'react';
import CalendarEvent from './CalendarEvent';
import './App.css';
import './CalendarTable.css';
import { EventData, HebrewDay, Months } from './assets/types';



interface CalendarTableProps {
  events: EventData[];
}

const CalendarTable: React.FC<CalendarTableProps> = ({ events }) => (
    <table className='table' dir="rtl">
      <thead>
        <tr>
          <th>יום \ חודש</th>
          {Object.values(Months).map((month) => (
            <th key={month}>{month}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Object.values(HebrewDay).map((day) => (
          <tr key={day}>
            <td style={{ fontWeight: 'bold' }}>{day}</td>
            {Object.values(Months).map((month) => (
              <td key={month}>
                {events.filter(e => e.day === day && e.month === month).map((event, idx) => (
                  <CalendarEvent key={idx} title={event.title} />
                ))}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
);

export default CalendarTable;
