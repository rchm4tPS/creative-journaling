export default function AddMonthSpread({ onAdd, month }) {
  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Left Page */}
      <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <img src="/assets/blue_planet_doodle_1782107860242.png" className="doodle doodle-blue" style={{ width: '200px', marginBottom: '2rem' }} alt="planet" />
        <div style={{ fontFamily: 'var(--font-amatic)', fontSize: '3rem', textAlign: 'center', color: 'var(--blue)' }}>
          You've reached the end of the month {month}!
        </div>
      </div>

      {/* Right Page */}
      <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'var(--font-hurricane)', fontSize: '4rem', marginBottom: '2rem', textAlign: 'center', lineHeight: 1 }}>
          Ready for<br />the next chapter?
        </div>
        
        <button 
          className="brutal-box interactive"
          onClick={onAdd}
          style={{ 
            padding: '1rem 2rem', 
            fontSize: '2.5rem', 
            fontFamily: 'var(--font-amatic)',
            fontWeight: 'bold',
            color: 'white',
            cursor: 'pointer',
            backgroundColor: 'var(--blue)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          Add Next Month
        </button>
      </div>
    </div>
  );
}
