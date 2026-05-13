import React from 'react'
import './MonthView.css'
import {
  getMonthGrid,
  formatDate,
  isSameDayCheck,
  isSameMonthCheck,
  isTodayCheck,
  CATEGORY_COLORS,
} from '../../utils/dateUtils'

const WEEKDAY_LABELS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']

export default function MonthView({ currentDate, events, hiddenCategories, onDayClick, onEventClick }) {
  const days = getMonthGrid(currentDate)
  const visibleEvents = events.filter(e => !hiddenCategories.includes(e.category))

  function getEventsForDay(day) {
    const dateStr = formatDate(day)
    return visibleEvents.filter(e => e.date === dateStr)
  }

  return (
    <div className="month-view">
      <div className="month-weekday-row">
        {WEEKDAY_LABELS.map(l => (
          <div key={l} className="month-weekday-label">{l}</div>
        ))}
      </div>
      <div className="month-grid">
        {days.map(day => {
          const isCurrentMonth = isSameMonthCheck(day, currentDate)
          const isToday = isTodayCheck(day)
          const dayEvents = getEventsForDay(day)
          const dateStr = formatDate(day)

          return (
            <div
              key={day.toISOString()}
              className={[
                'month-cell',
                isCurrentMonth ? '' : 'month-cell-other',
                isToday ? 'month-cell-today' : '',
              ].join(' ')}
              onClick={() => onDayClick(dateStr)}
            >
              <div className="month-cell-num">
                <span className={`month-num ${isToday ? 'month-num-today' : ''}`}>
                  {day.getDate()}
                </span>
              </div>
              <div className="month-cell-events">
                {dayEvents.slice(0, 3).map(event => (
                  <div
                    key={event.id}
                    className="month-event-pill"
                    style={{
                      background: `${CATEGORY_COLORS[event.category]}22`,
                      borderLeft: `3px solid ${CATEGORY_COLORS[event.category]}`,
                      color: CATEGORY_COLORS[event.category],
                    }}
                    onClick={e => { e.stopPropagation(); onEventClick(event) }}
                    title={`${event.title} ${event.startTime}`}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="month-more">+{dayEvents.length - 3} daha</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
