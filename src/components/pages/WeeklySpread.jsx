import { useState, useEffect } from 'react';

let globalNotes = {};
try { globalNotes = JSON.parse(localStorage.getItem('journalGlobalNotes')) || {}; } catch (e) {}

export default function WeeklySpread({ weekIndex, monthInfo }) {
  const monthKey = monthInfo ? monthInfo.key : '2026-5';
  const startOffset = monthInfo ? monthInfo.startOffset : 0;
  const daysInMonth = monthInfo ? monthInfo.daysInMonth : 30;

  if (!globalNotes[monthKey]) globalNotes[monthKey] = {};

  const [notes, setNotes] = useState(globalNotes[monthKey]);

  const handleNoteChange = (key, value) => {
    const newNotes = { ...notes, [key]: value };
    globalNotes[monthKey] = newNotes;
    localStorage.setItem('journalGlobalNotes', JSON.stringify(globalNotes));
    setNotes(newNotes);
  };

  const daysInWeek = [];
  const dayNames = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  
  for (let colIdx = 0; colIdx < 7; colIdx++) {
    const cellIndex = weekIndex * 7 + colIdx;
    const date = cellIndex - startOffset + 1;
    if (date >= 1 && date <= daysInMonth) {
      daysInWeek.push({
        date: date,
        name: dayNames[colIdx]
      });
    }
  }

  const leftDays = daysInWeek.slice(0, 4);
  const rightDays = daysInWeek.slice(4);

  // We want the blocks to stretch evenly to fill the page
  const renderDayBlock = (day, index) => {
    // Add random rotation to doodles for variety
    const doodleRotation = index * 45;
    const hasPlanet = index % 2 === 0;
    const noteKey = `week-${weekIndex}-day-${day.date}`;
    
    return (
      <div key={day.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0px 0', minHeight: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', width: '100%' }}>
          <div style={{ fontFamily: 'var(--font-hurricane)', fontSize: '3rem', paddingRight: '15px', lineHeight: '0.8', fontWeight: 'bold' }}>{day.name}</div>
          <div style={{ flex: 1, height: '10px', opacity: '50%', backgroundColor: '#3b82f6', marginBottom: '8px' }} />
        </div>
        <div style={{ display: 'flex', flex: 1, marginTop: '10px', minHeight: 0 }}>
          <div style={{ width: '100px', display: 'flex', justifyContent: 'center', paddingTop: '5px' }}>
            {/* Date Circle */}
            <div style={{ 
              position: 'relative', width: '55px', height: '55px', borderRadius: '50%', 
              border: '1.5px dashed var(--black)', display: 'flex', alignItems: 'center', justifyContent: 'center', 
              fontFamily: 'var(--font-hurricane)', fontSize: '2.5rem', fontWeight: 'bold' 
            }}>
              <div style={{ position: 'absolute', width: '35px', height: '35px', borderRadius: '50%', border: '1px solid var(--black)' }} />
              <div style={{ position: 'absolute', width: '65px', height: '65px', borderRadius: '50%', border: '0.5px dotted var(--blue)' }} />
              {day.date}
              
              {/* Decorative Doodles around circle */}
              {hasPlanet ? (
                <img src="/assets/blue_planet_doodle_1782107860242.png" className="doodle doodle-blue" style={{ position: 'absolute', width: '20px', top: '-10px', left: '-5px', transform: `rotate(${doodleRotation}deg)` }} alt="doodle" />
              ) : (
                <img src="/assets/blue_ufo_doodle_1782107869990.png" className="doodle doodle-blue" style={{ position: 'absolute', width: '25px', bottom: '-5px', right: '-15px', transform: `rotate(${doodleRotation}deg)` }} alt="doodle" />
              )}
              <div style={{ position: 'absolute', fontSize: '1rem', color: 'var(--blue)', top: '50%', left: '-15px', transform: 'translateY(-50%)' }}>⭐</div>
            </div>
          </div>
          <div style={{ flex: 1, paddingRight: '10px' }}>
            <textarea 
              value={notes[noteKey] || ''}
              onChange={(e) => handleNoteChange(noteKey, e.target.value)}
              style={{ 
                width: '100%', height: '100%', border: 'none', background: 'transparent', resize: 'none', 
                fontFamily: 'var(--font-hand)', fontSize: '1.5rem', padding: '0', color: 'var(--black)',
                outline: 'none', lineHeight: '1.4'
              }} 
              placeholder=" "
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Left Page */}
      <div style={{ flex: 1, padding: '2rem 2rem 1.5rem 2rem', display: 'flex', flexDirection: 'column' }}>
        {leftDays.map((day, i) => renderDayBlock(day, i))}
        {/* If left page has less than 4 blocks, add empty space to push them evenly or let them fill? 
            Flex: 1 will naturally fill the height evenly. But if there's only 1 day, it will be huge. 
            Let's add an empty spacer if needed. */}
        {Array.from({ length: Math.max(0, 4 - leftDays.length) }).map((_, i) => (
          <div key={`empty-left-${i}`} style={{ flex: 1 }} />
        ))}
      </div>

      {/* Right Page */}
      <div style={{ flex: 1, padding: '2rem 2rem 1.5rem 2rem', display: 'flex', flexDirection: 'column' }}>
        {rightDays.map((day, i) => renderDayBlock(day, i + 4))}
        
        {/* Notes block */}
        <div style={{ flex: rightDays.length < 4 ? 1 : 0.8, display: 'flex', flexDirection: 'column', padding: '0px 0', minHeight: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', width: '100%' }}>
            <div style={{ fontFamily: 'var(--font-hurricane)', fontSize: '3rem', paddingRight: '15px', lineHeight: '0.8', fontWeight: 'bold' }}>notes</div>
            <div style={{ flex: 1,  height: '10px', opacity: '50%', backgroundColor: '#3b82f6', marginBottom: '8px', position: 'relative' }}>
              {/* Hanging doodles */}
              <div style={{ position: 'absolute', right: '60px', top: '2.5px' }}>
                <div style={{ width: '1.5px', height: '25px', backgroundColor: '#3b82f6', margin: '0 auto' }} />
                <div style={{ color: 'var(--blue)', fontSize: '1.2rem', marginLeft: '-6px', marginTop: '-2px' }}>⭐</div>
              </div>
              <div style={{ position: 'absolute', right: '30px', top: '2.5px' }}>
                <div style={{ width: '1.5px', height: '15px', backgroundColor: '#3b82f6', margin: '0 auto' }} />
                <img src="/assets/blue_planet_doodle_1782107860242.png" className="doodle doodle-blue" style={{ width: '20px', marginLeft: '-10px', marginTop: '2px' }} alt="planet" />
              </div>
              <div style={{ position: 'absolute', right: '90px', top: '2.5px' }}>
                <div style={{ width: '1.5px', height: '35px', backgroundColor: '#3b82f6', margin: '0 auto' }} />
                <div style={{ color: 'var(--blue)', fontSize: '1rem', marginLeft: '-5px', marginTop: '0px' }}>⭐</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flex: 1, marginTop: '10px', minHeight: 0 }}>
            <textarea 
              value={notes[`week-${weekIndex}-notes`] || ''}
              onChange={(e) => handleNoteChange(`week-${weekIndex}-notes`, e.target.value)}
              style={{ 
                width: '100%', height: '100%', border: 'none', background: 'transparent', resize: 'none', 
                fontFamily: 'var(--font-hand)', fontSize: '1.5rem', padding: '10px 20px', color: 'var(--black)',
                outline: 'none', lineHeight: '1.2'
              }} 
              placeholder=" "
            />
          </div>
        </div>
        
        {/* Spacer for empty slots if week is very short */}
        {Array.from({ length: Math.max(0, 3 - rightDays.length) }).map((_, i) => (
          <div key={`empty-right-${i}`} style={{ flex: 1 }} />
        ))}
      </div>
    </div>
  );
}
