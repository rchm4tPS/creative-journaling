import React from 'react';

export default function CoverSpread({ allMonths }) {
  let periodStr = 'New Journal';
  if (allMonths && allMonths.length > 0) {
    const first = allMonths[0];
    const last = allMonths[allMonths.length - 1];
    if (first.year === last.year && first.monthName === last.monthName) {
      periodStr = `${first.monthName} ${first.year}`;
    } else {
      periodStr = `${first.monthName} ${first.year} - ${last.monthName} ${last.year}`;
    }
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Left Page: Empty space */}
      <div style={{ flex: 1 }}></div>
      
      {/* Right Page: The Cover */}
      <div style={{ flex: 1, position: 'relative' }}>
        <div style={{ 
          position: 'absolute', 
          top: '-0.5rem', right: '-0.5rem', bottom: '-0.5rem', left: '-0.5rem', 
          backgroundColor: '#0e1d3d', 
          color: 'var(--white)', 
          display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          borderLeft: '10px solid #1e293b',
          boxShadow: 'inset 8px 0 16px rgba(0,0,0,0.4)',
          zIndex: 10
        }}>
          
          {/* Decorative frames */}
          <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', right: '1.5rem', bottom: '1.5rem', border: '3px solid #fef08a', pointerEvents: 'none' }}></div>
          <div style={{ position: 'absolute', top: '2rem', left: '2rem', right: '2rem', bottom: '2rem', border: '1px solid #fef08a', pointerEvents: 'none' }}></div>

          <h1 style={{ fontFamily: 'var(--font-amatic)', fontSize: '7rem', margin: '0 0 1rem 0', textAlign: 'center', lineHeight: '0.8', textShadow: '4px 4px 0px rgba(0,0,0,0.5)', color: '#eeeff3' }}>
            CREATIVE<br/>JOURNAL
          </h1>
          
          <div style={{ width: '80px', height: '6px', backgroundColor: '#3b82f6', margin: '2rem 0', boxShadow: '2px 2px 0px rgba(0,0,0,0.5)' }}></div>
          
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem', letterSpacing: '2px', color: '#94a3b8' }}>
            THIS JOURNAL BELONGS TO:
          </div>
          <div style={{ fontFamily: 'var(--font-hurricane)', fontSize: '4.5rem', color: '#fef08a', marginBottom: '4rem', transform: 'rotate(-3deg)' }}>
            Me, Myself
          </div>
          
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem', letterSpacing: '2px', color: '#94a3b8', transform: 'rotate(2deg)' }}>
            TIME PERIOD:
          </div>
          <div className="brutal-box" style={{ backgroundColor: '#40507a', color: '#eeeff3', padding: '1rem 3rem', border: '3px solid #111827', boxShadow: '6px 6px 0px #111827', transform: 'rotate(2deg)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'center' }}>
              {periodStr}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
