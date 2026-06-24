import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

function FlippingPaper({ frontComponent, backComponent, direction }) {
  const [rotated, setRotated] = useState(direction === 'prev'); 

  useEffect(() => {
    // Trigger transition shortly after mount. Increased to 50ms to ensure initial DOM paint.
    const timer = setTimeout(() => {
      setRotated(direction === 'next');
    }, 50);
    return () => clearTimeout(timer);
  }, [direction]);

  return (
    <div 
      className="journal-page-wrapper right" 
      style={{ 
        zIndex: 50, 
        transform: rotated ? 'rotateY(-180deg)' : 'rotateY(0deg)',
        transition: 'transform 1.5s cubic-bezier(0.645, 0.045, 0.355, 1)',
        transformStyle: 'preserve-3d'
      }}
    >
      {/* Front: Spread i Right */}
      <div className="journal-page front" style={{ top: 0, left: 0, borderRadius: '0 12px 12px 0', borderLeft: '3px solid var(--black)', backgroundColor: 'var(--white)', backfaceVisibility: 'hidden', position: 'absolute', width: '100%', height: '100%' }}>
        <div style={{ width: '200%', height: '100%', position: 'absolute', top: 0, right: 0 }}>
          {frontComponent}
        </div>
      </div>
      
      {/* Back */}
      <div className="journal-page back" style={{ top: 0, left: 0, borderRadius: '12px 0 0 12px', borderRight: 'none', backgroundColor: 'var(--white)', transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', position: 'absolute', width: '100%', height: '100%' }}>
        <div style={{ width: '200%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
          {backComponent}
        </div>
      </div>
    </div>
  );
}

export default function JournalBook({ currentSpread, setCurrentSpread, animatingSpread, animatingComponent, flipDirection, spreads }) {

  const goToNext = () => {
    if (currentSpread < spreads.length - 1 && animatingSpread === null) {
      setCurrentSpread(currentSpread + 1);
    }
  };

  const goToPrev = () => {
    if (currentSpread > 0 && animatingSpread === null) {
      setCurrentSpread(currentSpread - 1);
    }
  };

  const isAnimating = animatingComponent !== null;
  const oldComponent = animatingComponent;
  const newComponent = spreads[currentSpread]?.component;

  const baseLeftComponent = isAnimating 
    ? (flipDirection === 'next' ? oldComponent : newComponent)
    : newComponent;
    
  const baseRightComponent = isAnimating
    ? (flipDirection === 'next' ? newComponent : oldComponent)
    : newComponent;

  const frontComponent = flipDirection === 'next' ? oldComponent : newComponent;
  const backComponent = flipDirection === 'next' ? newComponent : oldComponent;

  // The base left page should be hidden when we are at ANY cover.
  const isTargetCover = spreads[currentSpread]?.monthKey?.endsWith('-cover') || false;
  
  // It should also be hidden if we are flipping from a cover to the next spread
  // so the left page doesn't magically pop into existence before the flip finishes.
  const isFlippingFromCover = isAnimating && flipDirection === 'next' && (spreads[currentSpread - 1]?.monthKey?.endsWith('-cover') || false);
  
  const isLeftPageHidden = isTargetCover || isFlippingFromCover;

  return (
    <div className="journal-container">
      {currentSpread > 0 && (
        <div style={{ position: 'absolute', left: '-60px', top: '50%', transform: 'translateY(-50%)', zIndex: 100 }}>
          <button 
            className="brutal-box interactive" 
            style={{ padding: '10px', borderRadius: '50%', backgroundColor: 'var(--white)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={goToPrev}
          >
            <ChevronLeft size={32} />
          </button>
        </div>
      )}
      
      {currentSpread < spreads.length - 1 && (
        <div style={{ position: 'absolute', right: '-60px', top: '50%', transform: 'translateY(-50%)', zIndex: 100 }}>
          <button 
            className="brutal-box interactive" 
            style={{ padding: '10px', borderRadius: '50%', backgroundColor: 'var(--white)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={goToNext}
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}

      <div className="journal-book brutal-shadow">
        
        {/* Base Left Page */}
        <div className="journal-page-wrapper left" style={{ zIndex: 1, visibility: isLeftPageHidden ? 'hidden' : 'visible' }}>
          <div className="journal-page" style={{ top: 0, left: 0, borderRight: 'none', backgroundColor: 'var(--white)' }}>
            <div style={{ width: '200%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
              {baseLeftComponent}
            </div>
          </div>
        </div>

        {/* Base Right Page */}
        <div className="journal-page-wrapper right" style={{ zIndex: 1 }}>
          <div className="journal-page" style={{ top: 0, left: 0, borderLeft: '3px solid var(--black)', backgroundColor: 'var(--white)' }}>
            <div style={{ width: '200%', height: '100%', position: 'absolute', top: 0, right: 0 }}>
              {baseRightComponent}
            </div>
          </div>
        </div>

        {/* The Single Flipping Paper */}
        {isAnimating && (
          <FlippingPaper 
            frontComponent={frontComponent} 
            backComponent={backComponent} 
            direction={flipDirection} 
          />
        )}
        
      </div>
    </div>
  );
}
