import React from 'react'
import './CalendarHeader.css'
import {
  formatWeekRange,
  formatMonthLabel,
  formatDayLabel,
} from '../../utils/dateUtils'

export default function CalendarHeader({ view, setView, currentDate, onNavigate, onToday }) {
  function getTitle() {
    if (view === 'week') return formatWeekRange(currentDate)
    if (view === 'month') return formatMonthLabel(currentDate)
    if (view === 'day') return formatDayLabel(currentDate)
    return ''
  }

  return (
    <div className="cal-header">
      <div className="cal-header-left">
        <button className="today-btn" onClick={onToday}>Bugün</button>
        <div className="nav-arrows">
          <button className="nav-arrow" onClick={() => onNavigate(-1)} aria-label="Önceki">‹</button>
          <button className="nav-arrow" onClick={() => onNavigate(1)} aria-label="Sonraki">›</button>
        </div>
        <h2 className="cal-title">{getTitle()}</h2>
      </div>
      <div className="cal-header-right">
        <div className="view-switcher">
          {['week', 'month', 'day'].map(v => (
            <button
              key={v}
              className={`view-btn ${view === v ? 'view-btn-active' : ''}`}
              onClick={() => setView(v)}
            >
              {v === 'week' ? 'Haftalık' : v === 'month' ? 'Aylık' : 'Günlük'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
