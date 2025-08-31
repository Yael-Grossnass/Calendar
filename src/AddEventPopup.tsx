import React, { useState } from 'react';
import './AddEventPopup.css';
import { HebrewDay, Months, EventTypes, FamilyName, EventData } from './assets/types';

interface AddEventPopupProps {
  onSave: (event: EventData) => void;
  onClose: () => void;
  families: FamilyName[];
}


const AddEventPopup: React.FC<AddEventPopupProps> = ({ onSave, onClose, families }) => {
  const [event, setEvent] = useState<EventData>({
    title: '',
    day: HebrewDay.one,
    month: Months.Tishrei,
    family: families[0],
    eventType: EventTypes.BDay,
  });

  const handleChange = (field: keyof EventData, value: any) => {
    setEvent(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(event);
  };

  return (
    <div className="popup-backdrop">
      <div className="popup">
        <h2>הוסף אירוע חדש</h2>
        <form onSubmit={handleSubmit}>
          <label>
            כותרת:
            <input value={event.title} onChange={e => handleChange('title', e.target.value)} required />
          </label>
          <label>
            יום:
            <select value={event.day} onChange={e => handleChange('day', e.target.value as HebrewDay)}>
              {Object.entries(HebrewDay).map(([key, value]) => (
                <option key={key} value={value}>{value}</option>
              ))}
            </select>
          </label>
          <label>
            חודש:
            <select value={event.month} onChange={e => handleChange('month', e.target.value as Months)}>
              {Object.entries(Months).map(([key, value]) => (
                <option key={key} value={value}>{value}</option>
              ))}
            </select>
          </label>
          <label>
            משפחה:
            <select value={event.family} onChange={e => handleChange('family', e.target.value as FamilyName)}>
              {families.map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </label>
          <label>
            סוג אירוע:
            <select value={event.eventType} onChange={e => handleChange('eventType', e.target.value as EventTypes)}>
              {Object.entries(EventTypes).map(([key, value]) => (
                <option key={key} value={value}>{value}</option>
              ))}
            </select>
          </label>
          <div className="popup-actions">
            <button type="submit">שמור</button>
            <button type="button" onClick={onClose}>ביטול</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventPopup;
