import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ChevronRight as ChevronIcon } from 'lucide-react';

export default function ContextMenu({ isOpen, setIsOpen, onSpreadSelect, currentSpread, spreads = [] }) {
  const [expandedYear, setExpandedYear] = useState(null);
  const [expandedMonth, setExpandedMonth] = useState(null);

  // Sync expanded state with current spread when menu opens
  useEffect(() => {
    if (isOpen) {
      const activeSpread = spreads.find(s => s.id === currentSpread);
      if (activeSpread && activeSpread.monthKey !== 'end') {
        setExpandedYear(activeSpread.monthKey.split('-')[0]);
        setExpandedMonth(activeSpread.monthKey);
      }
    }
  }, [isOpen, currentSpread, spreads]);

  // Group spreads by year -> monthKey
  const groupedSpreads = spreads.reduce((acc, spread) => {
    if (spread.monthKey === 'end') return acc;
    const year = spread.monthKey.split('-')[0];
    
    if (!acc[year]) acc[year] = {};
    if (!acc[year][spread.monthKey]) {
      acc[year][spread.monthKey] = {
        monthName: spread.monthName,
        items: []
      };
    }
    acc[year][spread.monthKey].items.push(spread);
    return acc;
  }, {});

  const endSpread = spreads.find(s => s.monthKey === 'end');

  return (
    <>
      <button 
        className="hamburger-btn brutal-box interactive"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <div className={`side-menu custom-scrollbar ${isOpen ? 'open' : ''}`} style={{ backgroundColor: 'var(--white)' }}>
        
        {/* Branding */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 className="hand-drawn" style={{ fontSize: '3rem', color: 'var(--blue)', lineHeight: '1', margin: '0' }}>Cosmic</h1>
          <h2 className="hand-drawn" style={{ fontSize: '2rem', color: 'var(--black)', margin: '0', marginTop: '-5px' }}>Journal</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {Object.entries(groupedSpreads).map(([year, monthsObj]) => (
            <div key={year} style={{ marginBottom: '0.5rem' }}>
              {/* Year Button */}
              <button
                className="brutal-box interactive"
                style={{
                  width: '100%',
                  padding: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-hand)',
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  backgroundColor: 'var(--white)',
                  color: 'var(--black)',
                  border: '2px solid var(--black)',
                  cursor: 'pointer'
                }}
                onClick={() => setExpandedYear(expandedYear === year ? null : year)}
              >
                <span>{year}</span>
                {expandedYear === year ? <ChevronDown size={24} /> : <ChevronIcon size={24} />}
              </button>

              {/* Months for Year */}
              {expandedYear === year && (
                <div style={{ paddingLeft: '1rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {Object.entries(monthsObj).map(([monthKey, group]) => (
                    <div key={monthKey}>
                      {/* Month Button */}
                      <button
                        className="interactive"
                        style={{
                          width: '100%',
                          padding: '0.5rem 1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontFamily: 'var(--font-amatic)',
                          fontSize: '2rem',
                          fontWeight: 'bold',
                          backgroundColor: 'transparent',
                          color: 'var(--blue)',
                          border: 'none',
                          borderBottom: '2px solid var(--blue)',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                        onClick={() => setExpandedMonth(expandedMonth === monthKey ? null : monthKey)}
                      >
                        <span>{group.monthName}</span>
                        {expandedMonth === monthKey ? <ChevronDown size={20} /> : <ChevronIcon size={20} />}
                      </button>

                      {/* Spreads for Month */}
                      {expandedMonth === monthKey && (
                        <div style={{ paddingLeft: '1rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {group.items.map((spread) => (
                            <button
                              key={spread.id}
                              className={`brutal-box interactive menu-item ${currentSpread === spread.id ? 'active' : ''}`}
                              style={{
                                padding: '0.5rem 1rem',
                                textAlign: 'left',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '1rem',
                                fontWeight: 'bolder',
                                backgroundColor: currentSpread === spread.id ? 'var(--blue)' : 'var(--white)',
                                color: currentSpread === spread.id ? 'var(--white)' : 'var(--black)',
                                cursor: 'pointer'
                              }}
                              onClick={() => onSpreadSelect(spread.id)}
                            >
                              {spread.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Add Next Month Button at Bottom */}
          {endSpread && (
            <button
              className="brutal-box interactive"
              style={{
                width: '100%',
                marginTop: '2rem',
                padding: '1rem',
                textAlign: 'center',
                fontFamily: 'var(--font-amatic)',
                fontSize: '2.2rem',
                fontWeight: 'bold',
                backgroundColor: 'var(--blue)',
                color: 'var(--white)',
                border: '2px solid var(--black)',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center',
                gap: '10px'
              }}
              onClick={() => onSpreadSelect(endSpread.id)}
            >
              Add Next Month
            </button>
          )}
        </div>
      </div>
      
      {/* Overlay */}
      {isOpen && (
        <div 
          className="menu-overlay"
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            zIndex: 90,
            transition: 'background-color 0.6s ease'
          }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
