import React, { useState } from 'react'
import {
  getMiniCalendarDays,
  formatMonthYear,
  isSameDayCheck,
  isSameMonthCheck,
  isTodayCheck,
  formatDate,
  navigateMonth,
} from '../../utils/dateUtils'

const WEEKDAY_LABELS = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']

export default function MiniCalendar({ selectedDate, onSelectDate }) {
  const [viewMonth, setViewMonth] = useState(selectedDate || new Date())

  const days = getMiniCalendarDays(viewMonth)

  function handlePrev() {
    setViewMonth(d => navigateMonth(d, -1))
  }
  function handleNext() {
    setViewMonth(d => navigateMonth(d, 1))
  }

  return (
    <div className="mini-calendar">
      <div className="mini-cal-header">
        <button className="mini-nav-btn" onClick={handlePrev}>‹</button>
        <span className="mini-month-label">{formatMonthYear(viewMonth)}</span>
        <button className="mini-nav-btn" onClick={handleNext}>›</button>
      </div>
      <div className="mini-cal-grid">
        {WEEKDAY_LABELS.map(l => (
          <div key={l} className="mini-weekday">{l}</div>
        ))}
        {days.map(day => {
          const isSelected = selectedDate && isSameDayCheck(day, selectedDate)
          const isCurrentMonth = isSameMonthCheck(day, viewMonth)
          const isToday = isTodayCheck(day)
          return (
            <button
              key={day.toISOString()}
              className={[
                'mini-day',
                isSelected ? 'mini-day-selected' : '',
                isToday && !isSelected ? 'mini-day-today' : '',
                !isCurrentMonth ? 'mini-day-other-month' : '',
              ].join(' ')}
              onClick={() => onSelectDate(day)}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
