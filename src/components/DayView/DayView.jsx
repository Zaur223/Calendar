import React from 'react'
import './DayView.css'
import {
  formatDate,
  formatDayLabel,
  isTodayCheck,
  HOURS,
  getEventStyle,
  CATEGORY_COLORS,
  CATEGORY_BG,
} from '../../utils/dateUtils'

const START_HOUR = 8
const TOTAL_HOURS = 13

export default function DayView({ currentDate, events, hiddenCategories, onSlotClick, onEventClick }) {
  const dateStr = formatDate(currentDate)
  const isToday = isTodayCheck(currentDate)

  const dayEvents = events
    .filter(e => e.date === dateStr && !hiddenCategories.includes(e.category))

  function handleSlotClick(hour) {
    const hh = String(hour).padStart(2, '0')
    onSlotClick({ date: dateStr, startTime: `${hh}:00`, endTime: `${String(hour + 1).padStart(2, '0')}:00` })
  }

  return (
    <div className="day-view">
      <div className="day-view-header">
        <div className={`day-view-date-label ${isToday ? 'day-view-today' : ''}`}>
          {formatDayLabel(currentDate)}
        </div>
      </div>
      <div className="day-view-body">
        <div className="day-time-col">
          {HOURS.map(hour => (
            <div key={hour} className="day-time-label">
              {String(hour).padStart(2, '0')}:00
            </div>
          ))}
        </div>
        <div className="day-events-col">
          {HOURS.map(hour => (
            <div
              key={hour}
              className="day-hour-slot"
              onClick={() => handleSlotClick(hour)}
            />
          ))}
          {dayEvents.map(event => {
            const style = getEventStyle(event, START_HOUR, TOTAL_HOURS)
            const color = CATEGORY_COLORS[event.category]
            const bg = CATEGORY_BG[event.category]
            return (
              <div
                key={event.id}
                className="day-event"
                style={{
                  ...style,
                  borderLeft: `4px solid ${color}`,
                  background: bg,
                }}
                onClick={e => { e.stopPropagation(); onEventClick(event) }}
              >
                <div className="day-event-title" style={{ color }}>{event.title}</div>
                <div className="day-event-time">{event.startTime} – {event.endTime}</div>
                {event.description && (
                  <div className="day-event-desc">{event.description}</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
