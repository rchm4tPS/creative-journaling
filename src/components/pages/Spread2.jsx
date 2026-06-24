import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Play, X, Edit2, Trash2, Check } from 'lucide-react';

let globalAgendas = {};
try { globalAgendas = JSON.parse(localStorage.getItem('journalGlobalAgendas')) || {}; } catch (e) {}

let globalGrowthTracker = {};
try { globalGrowthTracker = JSON.parse(localStorage.getItem('journalGrowthTracker')) || {}; } catch (e) {}
export default function Spread2({ monthInfo }) {
  const safeMonthName = monthInfo ? monthInfo.monthName : 'June';
  const monthKey = monthInfo ? monthInfo.key : '2026-5';
  
  // Isolate global agendas per month
  if (!globalAgendas[monthKey]) {
    globalAgendas[monthKey] = {};
  }

  const startOffset = monthInfo ? monthInfo.startOffset : 0;
  const daysInMonth = monthInfo ? monthInfo.daysInMonth : 30;
  const numRows = Math.ceil((daysInMonth + startOffset) / 7);

  const days = ['WED', 'THUR', 'FRI', 'SAT', 'SUN'];
  
  const [selectedDate, setSelectedDate] = useState(null);
  const [agendas, setAgendas] = useState(globalAgendas[monthKey]);
  
  if (!globalGrowthTracker[monthKey]) {
    globalGrowthTracker[monthKey] = [];
  }
  const [growthTasks, setGrowthTasks] = useState(globalGrowthTracker[monthKey]);
  const growthTrackerListRef = useRef(null);
  const agendaListRef = useRef(null);

  const [inputText, setInputText] = useState('');
  const [editInputText, setEditInputText] = useState('');
  const [selectedColor, setSelectedColor] = useState('var(--blue)');
  const [editingIndex, setEditingIndex] = useState(null);

  const colors = ['var(--blue)', '#3b82f6', '#f59e0b', '#ef4444', '#10b981'];

  const handleAddAgenda = () => {
    if (inputText.trim() !== '') {
      const updated = { ...agendas };
      if (!updated[selectedDate]) updated[selectedDate] = [];
      updated[selectedDate].push({ text: inputText, color: selectedColor });
      setAgendas(updated);
      setInputText('');
      
      const currentMonthDataStr = localStorage.getItem(`journalMonth_${safeMonthName}`);
      let currentMonthData = null;
      if (currentMonthDataStr) {
        currentMonthData = JSON.parse(currentMonthDataStr);
      }
      if (currentMonthData) {
        localStorage.setItem(`journalMonth_${safeMonthName}`, JSON.stringify({ ...currentMonthData, agendas: updated }));
      }
      globalAgendas[monthKey] = updated;
      localStorage.setItem('journalGlobalAgendas', JSON.stringify(globalAgendas));
      
      setTimeout(() => {
        if (agendaListRef.current) {
          agendaListRef.current.scrollTop = agendaListRef.current.scrollHeight;
        }
      }, 50);
    }
  };

  const handleSaveEdit = () => {
    if (!editInputText.trim() || editingIndex === null) return;
    let newDayAgendas = [...(agendas[selectedDate] || [])];
    newDayAgendas[editingIndex] = { text: editInputText, color: selectedColor };
    
    const newAgendas = { ...agendas, [selectedDate]: newDayAgendas };
    globalAgendas[monthKey] = newAgendas;
    localStorage.setItem('journalGlobalAgendas', JSON.stringify(globalAgendas));
    setAgendas(newAgendas);
    setEditingIndex(null);
    setEditInputText('');
  };

  const handleEditAgenda = (idx) => {
    const ag = agendas[selectedDate][idx];
    setEditInputText(ag.text);
    setSelectedColor(ag.color);
    setEditingIndex(idx);
  };

  const handleDeleteAgenda = (idx) => {
    let newDayAgendas = [...(agendas[selectedDate] || [])];
    newDayAgendas.splice(idx, 1);
    
    const newAgendas = { ...agendas, [selectedDate]: newDayAgendas };
    globalAgendas[monthKey] = newAgendas;
    localStorage.setItem('journalGlobalAgendas', JSON.stringify(globalAgendas));
    setAgendas(newAgendas);
  };

  const handleAddGrowthTask = () => {
    // Deprecated: Using inline inputs now
  };

  const handleGrowthTaskChange = (index, value) => {
    const newTasks = [...growthTasks];
    let addedNew = false;
    if (index === growthTasks.length) {
      if (value.trim() !== '') {
        newTasks.push({ text: value, checked: false });
        addedNew = true;
      }
    } else {
      newTasks[index].text = value;
    }
    setGrowthTasks(newTasks);
    // Make sure to save!
    const currentMonthDataStr = localStorage.getItem(`journalMonth_${safeMonthName}`);
    let currentMonthData = null;
    if (currentMonthDataStr) {
      currentMonthData = JSON.parse(currentMonthDataStr);
    }
    if (currentMonthData) {
      const updatedData = { ...currentMonthData, growthTasks: newTasks };
      localStorage.setItem(`journalMonth_${safeMonthName}`, JSON.stringify(updatedData));
    }
    
    globalGrowthTracker[monthKey] = newTasks;
    localStorage.setItem('journalGrowthTracker', JSON.stringify(globalGrowthTracker));
    
    if (addedNew) {
      setTimeout(() => {
        if (growthTrackerListRef.current) {
          growthTrackerListRef.current.scrollTop = growthTrackerListRef.current.scrollHeight;
        }
      }, 50);
    }
  };

  const handleToggleGrowthTask = (idx) => {
    const newTasks = [...growthTasks];
    newTasks[idx].checked = !newTasks[idx].checked;
    globalGrowthTracker[monthKey] = newTasks;
    localStorage.setItem('journalGrowthTracker', JSON.stringify(globalGrowthTracker));
    setGrowthTasks(newTasks);
  };

  const getDayNumber = (colIdx, rowIdx) => {
    const cellIndex = rowIdx * 7 + colIdx;
    const startOffset = monthInfo ? monthInfo.startOffset : 0;
    const daysInMonth = monthInfo ? monthInfo.daysInMonth : 30;
    const date = cellIndex - startOffset + 1;
    if (date >= 1 && date <= daysInMonth) return date;
    return null;
  };

  const renderCalendarCells = (colIdx) => {
    let cells = [];
    for (let rowIdx = 0; rowIdx < numRows; rowIdx++) {
      const date = getDayNumber(colIdx, rowIdx);
      const dayAgendas = date ? (agendas[date] || []) : [];
      const visibleAgendas = dayAgendas.slice(0, 2);
      const extraCount = dayAgendas.length - 2;

      cells.push(
        <div 
          key={`cell-${colIdx}-${rowIdx}`} 
          className={date ? "interactive" : ""}
          style={{ 
            borderBottom: '1px solid var(--dot-color)', 
            height: '100%', 
            position: 'relative',
            cursor: date ? 'pointer' : 'default',
            backgroundColor: date ? 'var(--white)' : '#e2e8f0',
            padding: '5px',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            overflow: 'hidden'
          }}
          onClick={() => {
            if (date) {
              setSelectedDate(date);
              setEditingIndex(null);
              setInputText('');
            }
          }}
        >
          {date && (
            <span style={{ 
              position: 'absolute', 
              top: '20%', right: '0%', 
              transform: 'translate(-25%, 25%)',
              color: 'rgba(30, 58, 138, 0.12)', 
              fontSize: '3rem', 
              fontFamily: 'var(--font-hand)',
              fontWeight: 'bold',
              pointerEvents: 'none'
            }}>
              {date < 10 ? "0" + date : date}
            </span>
          )}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '2px', height: '100%' }}>
            {visibleAgendas.map((ag, i) => (
               <div key={i} style={{ backgroundColor: ag.color, color: 'var(--white)', fontSize: '0.8rem', padding: '2px 4px', borderRadius: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: 'var(--font-mono)', fontWeight: 'normal' }}>
                 {ag.text}
               </div>
            ))}
            {extraCount > 0 && (
               <div style={{ color: 'var(--black)', fontSize: '0.75rem', padding: '2px 4px', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>
                 +{extraCount} more
               </div>
            )}
          </div>
        </div>
      );
    }
    return cells;
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      
      {/* Overlay */}
      {selectedDate && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="brutal-box" style={{ width: '400px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--white)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontFamily: 'var(--font-hand)', fontSize: '3rem', margin: 0, color: 'var(--blue)' }}>{safeMonthName} {selectedDate}</h2>
              <button className="interactive" style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => { setSelectedDate(null); setEditingIndex(null); setInputText(''); setEditInputText(''); }}><X size={32} /></button>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              {colors.map(c => (
                <div key={c} className="interactive" style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: c, border: selectedColor === c ? '3px solid var(--black)' : '1px solid var(--black)', cursor: 'pointer' }} onClick={() => setSelectedColor(c)} />
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ flex: 1, position: 'relative', border: '2px solid var(--black)', backgroundColor: 'var(--white)' }}>
                <div style={{ 
                  visibility: 'hidden', whiteSpace: 'pre-wrap', wordBreak: 'break-word', 
                  fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 'bold', 
                  padding: '10px', minHeight: '1.5rem' 
                }}>
                  {inputText + (inputText.endsWith('\n') ? '\n' : '') + '\u200b'}
                </div>
                <textarea 
                  value={inputText} 
                  onChange={e => setInputText(e.target.value)} 
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAddAgenda(); } }} 
                  placeholder="Agenda..." 
                  style={{ 
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                    padding: '10px', border: 'none', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 'bold', 
                    resize: 'none', overflow: 'hidden', backgroundColor: 'transparent', outline: 'none' 
                  }} 
                />
              </div>
              <button className="brutal-box interactive" onClick={handleAddAgenda} style={{ padding: '0 1rem', cursor: 'pointer', fontWeight: 'bold', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', alignSelf: 'stretch' }}>ADD</button>
            </div>

            <div className="custom-scrollbar" ref={agendaListRef} style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '350px', paddingRight: '5px' }}>
              {(agendas[selectedDate] || []).map((ag, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'space-between' }}>
                  {editingIndex === i ? (
                    <>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1, paddingTop: '4px' }}>
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: selectedColor, border: '2px solid var(--black)', flexShrink: 0, marginTop: '3px' }} title="Selected Color" />
                        <div style={{ flex: 1, position: 'relative', borderBottom: '2px dashed var(--black)' }}>
                          <div style={{ 
                            visibility: 'hidden', whiteSpace: 'pre-wrap', wordBreak: 'break-word', 
                            fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 'bolder', 
                            padding: '2px 0', minHeight: '1.4rem' 
                          }}>
                            {editInputText + (editInputText.endsWith('\n') ? '\n' : '') + '\u200b'}
                          </div>
                          <textarea 
                            value={editInputText} 
                            onChange={e => setEditInputText(e.target.value)} 
                            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSaveEdit(); } }} 
                            placeholder="Edit agenda..." 
                            style={{ 
                              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                              padding: '2px 0', border: 'none', fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 'bolder', 
                              backgroundColor: 'transparent', outline: 'none', resize: 'none', overflow: 'hidden' 
                            }} 
                            autoFocus 
                          />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '5px', flexShrink: 0, alignItems: 'center' }}>
                        <button className="interactive" onClick={handleSaveEdit} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue)', display: 'flex', alignItems: 'center' }} title="Save">
                          <Check size={18} strokeWidth={3} />
                        </button>
                        <button className="interactive" onClick={() => { setEditingIndex(null); setEditInputText(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--black)', display: 'flex', alignItems: 'center' }} title="Cancel">
                          <X size={18} strokeWidth={3} />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1, paddingTop: '4px' }}>
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: ag.color, border: '2px solid var(--black)', flexShrink: 0, marginTop: '3px' }} />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 'bolder', wordBreak: 'break-word', whiteSpace: 'pre-wrap', lineHeight: 1.4 }}>{ag.text}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
                        <button className="interactive" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue)' }} onClick={() => handleEditAgenda(i)}>
                          <Edit2 size={16} />
                        </button>
                        <button className="interactive" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--black)' }} onClick={() => handleDeleteAgenda(i)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Left Page: 3 units decorative + 2 units Mon/Tue */}
      <div style={{ flex: 1, padding: '2rem 0 2rem 2rem', display: 'flex' }}>
        
        {/* Left 3 Units Area */}
        <div style={{ flex: 3, paddingRight: '2rem', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          
          <div style={{ fontFamily: 'var(--font-hurricane)', fontSize: '4.5rem', fontWeight: 'bold', margin: '1rem', zIndex: 2 }}>
            {safeMonthName}
          </div>

          {/* Decorative Planets */}
          <img src="/assets/blue_planet_doodle_1782107860242.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '20%', left: '10%', width: '60px' }} alt="planet" />
          <img src="/assets/blue_rocket_doodle_1782107850772.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '10%', right: '10%', width: '40px', transform: 'rotate(45deg)' }} alt="rocket" />
          {numRows > 5 && (
            <img src="/assets/blue_ufo_doodle_1782107869990.png" className="doodle doodle-blue" style={{ position: 'absolute', top: '25%', left: '35%', width: '100px', zIndex: 10 }} alt="ufo" />
          )}
          
          {/* Growth Tracker */}
          <div className="brutal-box" style={{ marginTop: 'auto', marginBottom: '2rem', minHeight: '330px', maxHeight: '450px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-28px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--blue)', color: 'var(--white)', padding: '5px 15px', borderRadius: '5px', border: '2px solid var(--black)' }}>
              <Play size={30} fill="var(--white)" />
            </div>
            <div style={{ fontFamily: 'var(--font-amatic)', textAlign: 'center', marginTop: '32px', fontSize: '2.25rem', fontWeight: 'bold' }}>
              GROWTH TRACKER
            </div>
            <div style={{ margin: '5px 15px', borderBottom: '2px solid var(--blue)' }} />
            
            <div className="custom-scrollbar" ref={growthTrackerListRef} style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 15px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[...growthTasks, { text: '', checked: false }].map((task, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                  <div 
                    className="interactive" 
                    style={{ width: '16px', height: '16px', border: '2px solid var(--black)', backgroundColor: task.checked ? 'var(--blue)' : 'var(--white)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginTop: '6px' }} 
                    onClick={() => {
                      if (i < growthTasks.length) handleToggleGrowthTask(i);
                    }}
                  >
                    {task.checked && <Check size={14} color="var(--white)" strokeWidth={4} />}
                  </div>
                  <div style={{ flex: 1, position: 'relative', borderBottom: '1.5px dotted var(--black)', padding: '0 0 2px 0' }}>
                    <div style={{ 
                      visibility: 'hidden', whiteSpace: 'pre-wrap', wordBreak: 'break-word', 
                      fontFamily: 'var(--font-hand)', fontSize: '1.35rem', lineHeight: 1.2, minHeight: '1.62rem'
                    }}>
                      {task.text + (task.text.endsWith('\n') ? '\n' : '') + '\u200b'}
                    </div>
                    <textarea 
                      value={task.text} 
                      onChange={e => handleGrowthTaskChange(i, e.target.value)} 
                      placeholder={i === growthTasks.length ? "Type something . . ." : ""}
                      style={{ 
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        fontFamily: 'var(--font-hand)', fontSize: '1.35rem', 
                        color: task.checked ? '#6b7280' : 'var(--black)', 
                        textDecoration: task.checked ? 'line-through' : 'none', 
                        lineHeight: 1.2, border: 'none', backgroundColor: 'transparent', outline: 'none',
                        resize: 'none', overflow: 'hidden'
                      }} 
                    />
                  </div>
                  {i < growthTasks.length && (
                    <button 
                      className="interactive"
                      onClick={() => {
                        const newTasks = [...growthTasks];
                        newTasks.splice(i, 1);
                        setGrowthTasks(newTasks);
                        globalGrowthTracker[monthKey] = newTasks;
                        localStorage.setItem('journalGrowthTracker', JSON.stringify(globalGrowthTracker));
                      }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--black)', display: 'flex', alignItems: 'center', padding: '0 0 4px 4px' }}
                      title="Delete Task"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 2 Units: Mon & Tue */}
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: numRows > 5 ? '0px' : '80px', transition: 'height 0.3s' }}></div>
          <div style={{ flex: 1, marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', border: '3px solid var(--black)', borderRight: 'none', backgroundColor: 'var(--white)', boxShadow: 'var(--brutal-shadow)' }}>
             {['MON', 'TUES'].map((day, idx) => (
               <div key={day} style={{ borderRight: idx === 0 ? '1px solid var(--black)' : 'none', display: 'flex', flexDirection: 'column' }}>
                 <div style={{ fontFamily: 'var(--font-amatic)', textAlign: 'center', padding: '5px', borderBottom: '2px solid var(--blue)', color: 'var(--blue)', fontSize: '2rem', fontWeight: 'bold', backgroundColor: '#b2cefb' }}>{day}</div>
                 <div style={{ flex: 1, display: 'grid', gridTemplateRows: `repeat(${numRows}, 1fr)` }}>
                   {renderCalendarCells(idx)}
                 </div>
               </div>
             ))}
          </div>
        </div>

      </div>

      {/* Right Page: 5 grids Wed - Sun */}
      <div style={{ flex: 1, padding: '2rem 2rem 2rem 0', display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Decorative */}
        <div style={{ height: numRows > 5 ? '0px' : '80px', position: 'relative', transition: 'height 0.3s' }}>
           {numRows <= 5 && (
             <img src="/assets/blue_ufo_doodle_1782107869990.png" className="doodle doodle-blue" style={{ position: 'absolute', right: '-5%', bottom: '0px', width: '120px', zIndex: 1 }} alt="ufo" />
           )}
        </div>

        {/* 5 Days Grid */}
        <div style={{ flex: 1, marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', border: '3px solid var(--black)', backgroundColor: 'var(--white)', boxShadow: 'var(--brutal-shadow)' }}>
           {days.map((day, idx) => (
             <div key={day} style={{ borderRight: idx < 4 ? '1px solid var(--black)' : 'none', display: 'flex', flexDirection: 'column' }}>
               <div style={{ fontFamily: 'var(--font-amatic)', textAlign: 'center', padding: '5px', borderBottom: '2px solid var(--blue)', color: 'var(--blue)', fontSize: '2rem', fontWeight: 'bold', backgroundColor: '#b2cefb' }}>{day}</div>
               <div style={{ flex: 1, display: 'grid', gridTemplateRows: `repeat(${numRows}, 1fr)` }}>
                 {renderCalendarCells(idx + 2)}
               </div>
             </div>
           ))}
        </div>
        
      </div>

    </div>
  );
}
