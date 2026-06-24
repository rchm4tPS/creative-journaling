import { useState, useRef, useEffect } from 'react';
import ContextMenu from './components/ContextMenu';
import JournalBook from './components/JournalBook';
import Spread1 from './components/pages/Spread1';
import Spread2 from './components/pages/Spread2';
import Spread3 from './components/pages/Spread3';
import WeeklySpread from './components/pages/WeeklySpread';
import AddMonthSpread from './components/pages/AddMonthSpread';
import CoverSpread from './components/pages/CoverSpread';
import { Minimize } from "lucide-react";
import './index.css';

const getMonthInfo = (year, monthIndex) => {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1; 
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const monthName = new Date(year, monthIndex, 1).toLocaleString('default', { month: 'long' });
  return { startOffset, daysInMonth, monthName, year, month: monthIndex, key: `${year}-${monthIndex}` };
};

function App() {
  const [monthsData, setMonthsData] = useState(() => {
    const saved = localStorage.getItem('journalMonthsData');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse monthsData from localStorage", e);
      }
    }
    const now = new Date();
    return [{ year: now.getFullYear(), month: now.getMonth() }];
  });

  useEffect(() => {
    localStorage.setItem('journalMonthsData', JSON.stringify(monthsData));
  }, [monthsData]);

  // Animation state lifted here to ensure synchronous updates without 1-frame flashes
  const [animatingSpread, setAnimatingSpread] = useState(null);
  const [animatingComponent, setAnimatingComponent] = useState(null);
  const [flipDirection, setFlipDirection] = useState(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSpread, setCurrentSpread] = useState(0);

  const handleAddNextMonth = () => {
    if (animatingSpread !== null) return;
    const lastMonth = monthsData[monthsData.length - 1];
    const nextMonth = lastMonth.month === 11 ? 0 : lastMonth.month + 1;
    const nextYear = lastMonth.month === 11 ? lastMonth.year + 1 : lastMonth.year;
    
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log('Audio play blocked:', e));
    }
    
    setFlipDirection('next');
    setAnimatingSpread(currentSpread);
    setAnimatingComponent(spreads[currentSpread]?.component);
    
    // We intentionally don't change currentSpread here, it stays N, 
    // but the spreads array updates so spreads[N] is the new month cover!
    setMonthsData([...monthsData, { year: nextYear, month: nextMonth }]);
    
    setTimeout(() => {
      setAnimatingSpread(null);
      setAnimatingComponent(null);
      setFlipDirection(null);
    }, 1550);
  };

  const spreads = [];
  
  // Calculate full month info list
  const allMonthInfos = monthsData.map(mData => getMonthInfo(mData.year, mData.month));
  
  let currentYear = null;

  monthsData.forEach((mData, index) => {
    const info = allMonthInfos[index];
    
    // Generate a cover for each new year
    if (info.year !== currentYear) {
      currentYear = info.year;
      const yearMonths = allMonthInfos.filter(m => m.year === currentYear);
      spreads.push({ 
        id: spreads.length, 
        monthKey: `${currentYear}-cover`, 
        monthName: 'Yearly Cover', 
        name: `Cover ${currentYear}`, 
        component: <CoverSpread allMonths={yearMonths} key={`journal-cover-${currentYear}`} /> 
      });
    }

    const numWeeks = Math.ceil((info.daysInMonth + info.startOffset) / 7);
    
    spreads.push({ id: spreads.length, monthKey: info.key, monthName: info.monthName, name: 'Month Cover', component: <Spread1 monthInfo={info} key={`${info.key}-cover`} /> });
    spreads.push({ id: spreads.length, monthKey: info.key, monthName: info.monthName, name: 'Glance Calendar', component: <Spread2 monthInfo={info} key={`${info.key}-cal`} /> });
    spreads.push({ id: spreads.length, monthKey: info.key, monthName: info.monthName, name: 'Mood & Habits', component: <Spread3 monthInfo={info} key={`${info.key}-mood`} /> });
    
    for (let i = 0; i < numWeeks; i++) {
      spreads.push({ id: spreads.length, monthKey: info.key, monthName: info.monthName, name: `Weekly Spread (Week ${i + 1})`, component: <WeeklySpread monthInfo={info} weekIndex={i} key={`${info.key}-week-${i}`} /> });
    }

    // Only show the "Add Next Month" spread at the very end of the journal
    if (index === monthsData.length - 1) {
      spreads.push({ id: spreads.length, monthKey: 'end', monthName: 'Add Next Month', name: 'Add New Month', component: <AddMonthSpread onAdd={handleAddNextMonth} month={info.monthName} key={`add-month-${info.key}`} /> });
    }
  });
  

  const audioRef = useRef(null);
  
  const [scale, setScale] = useState(1);
  const [testTime, setTestTime] = useState(null);
  const [sliderMinimized, setSliderMinimized] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      // Base fixed size for our journal (including space for navigation buttons)
      const baseWidth = 1400;
      const baseHeight = 800;
      
      const scaleX = window.innerWidth / baseWidth;
      const scaleY = window.innerHeight / baseHeight;
      
      // Use the smaller scale so it always fits on screen, capped at 1.2x zoom
      let newScale = Math.min(scaleX, scaleY);
      if (newScale > 1.2) newScale = 1.2;
      
      setScale(newScale);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Dynamic background color based on time of day
  useEffect(() => {
    const updateTimeBasedBackground = () => {
      let hours;
      if (testTime !== null) {
        hours = testTime;
      } else {
        const now = new Date();
        hours = now.getHours() + now.getMinutes() / 60;
      }
      
      // Distance from noon (12:00). Range: 0 to 12
      const distFromNoon = Math.abs(hours - 12);
      
      // Apply an easing curve so it stays light longer during the day
      const ratio = Math.pow(distFromNoon / 12, 1.5); 
      // 0 at noon (light), 1 at midnight (dark)

      // Noon (Wood Brown): rgb(193, 154, 107)
      // Midnight (Dark Blue): rgb(15, 23, 42)
      const bgR = Math.round(193 - ratio * 178);
      const bgG = Math.round(154 - ratio * 131);
      const bgB = Math.round(107 - ratio * 65);
      
      // Noon Dot (Darker Wood): rgb(140, 110, 75)
      // Midnight Dot (Dark Blue-Gray): rgb(30, 41, 59)
      const dotR = Math.round(140 - ratio * 110);
      const dotG = Math.round(110 - ratio * 69);
      const dotB = Math.round(75 - ratio * 16);
      
      document.body.style.backgroundColor = `rgb(${bgR}, ${bgG}, ${bgB})`;
      document.body.style.transition = 'background-color 1s ease'; // Smooth transition if tested dynamically
      document.documentElement.style.setProperty('--dot-color', `rgb(${dotR}, ${dotG}, ${dotB})`);
    };

    updateTimeBasedBackground();
    
    if (testTime === null) {
      const interval = setInterval(updateTimeBasedBackground, 60000); // Update every minute
      return () => clearInterval(interval);
    }
  }, [testTime]);

  // Play audio on spread change
  const handleSpreadChange = (newSpread) => {
    if (newSpread === currentSpread || animatingSpread !== null) {
      setMenuOpen(false);
      return;
    }
    
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log('Audio play blocked:', e));
    }

    const direction = newSpread > currentSpread ? 'next' : 'prev';
    setFlipDirection(direction);
    setAnimatingSpread(currentSpread); // This represents the old spread!
    setAnimatingComponent(spreads[currentSpread].component);
    setCurrentSpread(newSpread);
    setMenuOpen(false);

    setTimeout(() => {
      setAnimatingSpread(null);
      setAnimatingComponent(null);
      setFlipDirection(null);
    }, 1550);
  };

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* Audio element for page turn */}
      <audio ref={audioRef} src="/assets/page-turn.mp3" preload="auto" />
      
      <ContextMenu 
        isOpen={menuOpen} 
        setIsOpen={setMenuOpen} 
        currentSpread={currentSpread}
        onSpreadSelect={handleSpreadChange}
        spreads={spreads}
      />

      {/* Scaling Container */}
      <div style={{
        width: '1200px',
        height: '800px',
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        transition: 'transform 0.1s ease-out',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}>
        <JournalBook 
          currentSpread={currentSpread} 
          setCurrentSpread={handleSpreadChange} 
          animatingSpread={animatingSpread}
          animatingComponent={animatingComponent}
          flipDirection={flipDirection}
          spreads={spreads}
        />
      </div>
      
      {/* Temporary Time Slider */}
      <div style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 1000, backgroundColor: 'var(--white)', padding: sliderMinimized ? '5px 10px' : '15px', border: '3px solid var(--black)', boxShadow: '4px 4px 0px var(--black)' }}>
        {sliderMinimized ? (
          <div 
            style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
            onClick={() => setSliderMinimized(false)}
            title="Expand Time Slider"
          >
            <span>⏰</span>
            <span>{testTime === null ? 'Real Time' : `${Math.floor(testTime).toString().padStart(2, '0')}:${Math.floor((testTime%1)*60).toString().padStart(2, '0')}`}</span>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
                Time: {testTime === null ? 'Real Time' : `${Math.floor(testTime).toString().padStart(2, '0')}:${Math.floor((testTime%1)*60).toString().padStart(2, '0')}`}
              </div>
              <button 
                onClick={() => setSliderMinimized(true)} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', padding: '0', lineHeight: '1' }}
                title="Minimize Slider"
              >
                <Minimize size={20} strokeWidth={2} color="#333" />
              </button>
            </div>
            <input 
              type="range" 
              min="0" max="24" step="0.5" 
              value={testTime === null ? 12 : testTime} 
              onChange={(e) => setTestTime(parseFloat(e.target.value))} 
              style={{ width: '200px', cursor: 'pointer' }} 
            />
            <button 
              onClick={() => setTestTime(null)}
              className="brutal-box interactive"
              style={{ display: 'block', marginTop: '10px', width: '100%', padding: '5px', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}
            >
              Reset to Real Time
            </button>
          </>
        )}
      </div>

    </div>
  );
}

export default App;
