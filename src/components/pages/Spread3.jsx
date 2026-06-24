import { useState } from 'react';

let globalMoodColors = {};
try { globalMoodColors = JSON.parse(localStorage.getItem('journalGlobalMoodColors')) || {}; } catch (e) {}
let globalHabitColors = {};
try { globalHabitColors = JSON.parse(localStorage.getItem('journalGlobalHabitColors')) || {}; } catch (e) {}

export default function Spread3({ monthInfo }) {
  const habits = ['WORKOUT', 'EAT HEALTHY', 'WATER', 'CLEAN', 'FLOSS', 'VITAMINS', 'PUASA'];
  const monthKey = monthInfo ? monthInfo.key : '2026-5';
  
  if (!globalMoodColors[monthKey]) globalMoodColors[monthKey] = {};
  if (!globalHabitColors[monthKey]) globalHabitColors[monthKey] = {};

  // Mood tracker state
  const [moodColors, setMoodColors] = useState(globalMoodColors[monthKey]);
  const moodPalette = ['var(--white)', '#1e3a8a', '#3b82f6', '#60a5fa', '#93c5fd'];
  
  const handleMoodClick = (day) => {
    const currentColorIdx = moodPalette.indexOf(moodColors[day] || 'var(--white)');
    const nextColor = moodPalette[(currentColorIdx + 1) % moodPalette.length];
    const newMoodColors = { ...moodColors, [day]: nextColor };
    globalMoodColors[monthKey] = newMoodColors;
    localStorage.setItem('journalGlobalMoodColors', JSON.stringify(globalMoodColors));
    setMoodColors(newMoodColors);
  };

  const renderMoodCircles = () => {
    const circles = [];
    const totalDays = monthInfo ? monthInfo.daysInMonth : 30;
    const radius = 160; // Larger radius so they don't stack
    for (let i = 1; i <= totalDays; i++) {
      const angle = (i / totalDays) * 2 * Math.PI - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const bgColor = moodColors[i] || 'var(--white)';
      const isDarkBg = bgColor === '#1e3a8a' || bgColor === '#3b82f6';
      
      circles.push(
        <div 
          key={i} 
          className="interactive-circle"
          style={{ 
            position: 'absolute', 
            left: `calc(50% + ${x}px - 16px)`, 
            top: `calc(50% + ${y}px - 16px)`, 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 'bold',
            color: isDarkBg ? 'var(--white)' : 'var(--black)',
            backgroundColor: bgColor,
            border: '2px solid var(--black)',
            boxShadow: '2px 2px 0px var(--black)',
            cursor: 'pointer',
            zIndex: 10
          }}
          onClick={(e) => {
            e.stopPropagation(); // prevent any overlapping click issues
            handleMoodClick(i);
          }}
        >
          {i}
        </div>
      );
    }
    return circles;
  };

  // Habit tracker state
  const [habitColors, setHabitColors] = useState(globalHabitColors[monthKey]);
  const handleHabitClick = (habit, day) => {
    const key = `${habit}-${day}`;
    const currentColor = habitColors[key];
    const newColor = currentColor === 'var(--blue)' ? 'var(--white)' : 'var(--blue)';
    const newHabitColors = { ...habitColors, [key]: newColor };
    globalHabitColors[monthKey] = newHabitColors;
    localStorage.setItem('journalGlobalHabitColors', JSON.stringify(globalHabitColors));
    setHabitColors(newHabitColors);
  };

  const renderMiniCalendar = (habit) => {
    const startOffset = monthInfo ? monthInfo.startOffset : 0;
    const daysInMonth = monthInfo ? monthInfo.daysInMonth : 30;
    const numCells = Math.ceil((daysInMonth + startOffset) / 7) * 7;
    
    const cells = Array.from({length: numCells}, (_, i) => {
      const date = i - startOffset + 1;
      if (date >= 1 && date <= daysInMonth) return date;
      return null;
    });

    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', padding: '5px', fontSize: '1rem', fontFamily: 'var(--font-amatic)', fontWeight: 'bold' }}>
        {cells.map((d, index) => {
          if (!d) return <div key={`empty-${index}`} />;
          const key = `${habit}-${d}`;
          const isFilled = habitColors[key] === 'var(--blue)';
          return (
            <div 
              key={d} 
              className="interactive"
              style={{ 
                textAlign: 'center', 
                color: isFilled ? 'var(--white)' : 'var(--black)',
                backgroundColor: isFilled ? 'var(--blue)' : 'var(--white)',
                cursor: 'pointer',
                borderRadius: '2px'
              }}
              onClick={() => handleHabitClick(habit, d)}
            >
              {d}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      
      {/* Left Page: Mood Tracker */}
      <div style={{ flex: 1, padding: '3rem', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div style={{ position: 'relative', width: '350px', height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '2rem' }}>
          {/* Central Text */}
          <div style={{ fontFamily: 'var(--font-hurricane)', fontSize: '4.5rem', fontWeight: 'bold', textAlign: 'center', lineHeight: '1' }}>
            Mood<br/>Tracker
          </div>
          
          {/* Circular Elements representing days */}
          {renderMoodCircles()}
          
          <img src="/assets/blue_planet_doodle_1782107860242.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '-30px', left: '1%', transform: 'translateX(-80%)', width: '120px', zIndex: 1 }} alt="planet" />
          <img src="/assets/blue_sun_doodle_1782107889764.png" className="doodle doodle-blue" style={{ position: 'absolute', left: '10px', top: '110%', transform: 'translateY(50%)', width: '100px', zIndex: 1 }} alt="sun" />
          <img src="/assets/blue_ufo_doodle_1782107869990.png" className="doodle doodle-blue" style={{ position: 'absolute', right: '-150px', top: '50%', transform: 'translateY(10%)', width: '145px', zIndex: 1 }} alt="ufo" />
          
        </div>

        {/* Legend */}
        <div style={{ marginTop: 'auto', marginBottom: '3rem', display: 'flex', gap: '20px', alignItems: 'center' }}>
           {[
             { color: '#1e3a8a', icon: '☹️' },
             { color: '#3b82f6', icon: '😐' },
             { color: '#60a5fa', icon: '🙂' },
             { color: '#93c5fd', icon: '😁' }
           ].map((mood, idx) => (
             <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
               <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: mood.color, border: '2px solid var(--black)' }} />
               <span style={{ fontSize: '1.2rem' }}>{mood.icon}</span>
             </div>
           ))}
        </div>

      </div>

      {/* Right Page: Habit Tracker */}
      <div style={{ flex: 1, padding: '1.5rem 3rem', display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '1.5rem', position: 'relative', display: 'inline-block', alignSelf: 'center' }}>
          <span style={{ 
            fontFamily: 'var(--font-hurricane)', 
            fontSize: '3.75rem', 
            fontWeight: 'bold', 
            position: 'relative', 
            zIndex: 1 
          }}>
            Habit Tracker
            <span style={{
              position: 'absolute',
              bottom: '20%',
              left: '-50%',
              width: '200%',
              height: '60%',
              backgroundColor: 'rgba(21, 135, 250, 0.4)',
              zIndex: -1,
              transform: 'rotate(-2deg)',
              borderRadius: '2px'
            }} />
          </span>
        </div>

        {/* 3x3 Grid for habits */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: '16px', rowGap: '30px', paddingBottom: '40px' }}>
          {habits.map((habit, i) => (
            <div key={habit} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontFamily: 'var(--font-amatic)', textAlign: 'center', fontSize: '1.85rem', color: 'var(--black)', fontWeight: 'bold' }}>
                - {habit} -
              </div>
              <div className="brutal-box" style={{ width: '100%', backgroundColor: 'var(--white)', marginTop: '5px' }}>
                {renderMiniCalendar(habit)}
              </div>
            </div>
          ))}
        </div>
        
      </div>

    </div>
  );
}
