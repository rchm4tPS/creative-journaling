export default function Spread1({ monthInfo }) {
  const safeMonthName = monthInfo ? monthInfo.monthName : 'June';

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Left Page */}
      <div style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

        <div style={{ position: 'relative', width: '80%', height: '60%' }}>
          <img src="/assets/blue_planet_doodle_1782107860242.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '10%', left: '10%', width: '120px', animation: 'float 6s ease-in-out infinite' }} alt="planet" />
          <img src="/assets/blue_ufo_doodle_1782107869990.png" className="doodle doodle-blue" style={{ position: 'absolute', bottom: '10%', right: '0', width: '100px', animation: 'float-reverse 5s ease-in-out infinite' }} alt="ufo" />
          <img src="/assets/blue_sun_doodle_1782107889764.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '40%', left: '40%', width: '60px', animation: 'float 4s ease-in-out infinite' }} alt="sun" />
        </div>

        <div style={{ fontFamily: 'var(--font-amatic)', fontSize: '2.5rem', textAlign: 'center', marginTop: '0rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ marginBottom: '-1.5rem' }}>KEEP YOUR&nbsp;&nbsp;<span style={{ fontFamily: 'var(--font-hurricane)', fontSize: '4rem', color: 'var(--blue)', fontWeight: 'bold' }}>eyes</span>&nbsp;&nbsp;&nbsp;ON THE <span style={{ fontFamily: 'var(--font-hurricane)', fontSize: '3.7rem', color: 'var(--blue)', fontWeight: 'bold' }}>stars</span>,</span>
          <span style={{ marginBottom: '-1rem' }}>AND YOUR&nbsp;<span style={{ fontFamily: 'var(--font-hurricane)', fontSize: '3.5rem', color: 'var(--blue)', fontWeight: 'bold' }}> feet </span>&nbsp;&nbsp;ON THE <span style={{ fontFamily: 'var(--font-hurricane)', fontSize: '3.75rem', color: 'var(--blue)', fontWeight: 'bold' }}>&nbsp;ground</span>.</span>
        </div>
      </div>

      {/* Right Page */}
      <div style={{ flex: 1, padding: '1rem', marginTop: '-3rem', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

        <img src="/assets/blue_ufo_doodle_1782107869990.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '10%', left: '10%', width: '80px', transform: 'rotate(-15deg)' }} alt="ufo" />
        <img src="/assets/blue_rocket_doodle_1782107850772.png" className="doodle doodle-blue" style={{ position: 'absolute', bottom: '10%', right: '15%', width: '100px', transform: 'rotate(25deg)' }} alt="rocket" />

        {/* Orbit Circles */}
        <div style={{ position: 'absolute', width: '350px', height: '350px', borderRadius: '50%', border: '2px dashed var(--black)' }} />
        <div style={{ position: 'absolute', width: '250px', height: '250px', borderRadius: '50%', border: '2px solid var(--black)' }} />
        <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', border: '2px dashed var(--black)' }} />

        <img src="/assets/blue_sun_doodle_1782107889764.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '30%', width: '70px' }} alt="sun" />

        <div style={{ fontFamily: 'var(--font-hurricane)', fontSize: '5.5rem', fontWeight: '600', zIndex: 10, backgroundColor: 'var(--white)', padding: '0 20px', borderRadius: '10px' }}>
          {safeMonthName}
        </div>

      </div>
    </div>
  );
}
