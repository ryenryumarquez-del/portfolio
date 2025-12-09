import React from 'react';
import Window from '../OS/Window';

const CalendarApp = (props) => {
  const today = new Date();
  const month = today.toLocaleString('default', { month: 'long' });
  const year = today.getFullYear();
  const daysInMonth = new Date(year, today.getMonth() + 1, 0).getDate();

  return (
    <Window {...props} title="Date/Time Properties" width={300}>
      <div style={{ padding: '15px' }}>
        <div className="inset-border" style={{ background: 'white', padding: '10px', textAlign: 'center' }}>
          <h3>{month} {year}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', fontSize: '12px' }}>
            {['S','M','T','W','T','F','S'].map(d => <b key={d}>{d}</b>)}
            {[...Array(daysInMonth)].map((_, i) => (
              <div 
                key={i} 
                style={{ 
                  background: i+1 === today.getDate() ? '#000080' : 'transparent',
                  color: i+1 === today.getDate() ? 'white' : 'black',
                  padding: '2px' 
                }}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: '10px', textAlign: 'center' }}>
            Current Time: {today.toLocaleTimeString()}
        </div>
      </div>
    </Window>
  );
};

export default CalendarApp;