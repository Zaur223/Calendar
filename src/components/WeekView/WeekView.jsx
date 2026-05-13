import React from 'react'
import './WeekView.css'
import {
  getWeekDays,
  formatDayHeader,
  formatDate,
  isTodayCheck,
  HOURS,
  getEventStyle,
  CATEGORY_COLORS,
  CATEGORY_BG,
} from '../../utils/dateUtils'

const START_HOUR = 8
const TOTAL_HOURS = 13 // 08:00 to 21:00

export default function WeekView({ currentDate, events, hiddenCategories, onSlotClick, onEventClick }) {
  const days = getWeekDays(currentDate)

  const visibleEvents = events.filter(e => !hiddenCategories.includes(e.category))

  function getEventsForDay(day) {
    const dateStr = formatDate(day)
    return visibleEvents.filter(e => e.date === dateStr)
  }

  function handleSlotClick(day, hour) {
    const dateStr = formatDate(day)
    const hh = String(hour).padStart(2, '0')
    onSlotClick({ date: dateStr, startTime: `${hh}:00`, endTime: `${String(hour + 1).padStart(2, '0')}:00` })
  }

  return (
    <div className="week-view">
      {/* Day headers */}
      <div className="week-header-row">
        <div className="time-gutter" />
        {days.map(day => {
          const { day: dayLabel, num } = formatDayHeader(day)
          const isToday = isTodayCheck(day)
          return (
            <div key={day.toISOString()} className={`week-day-header ${isToday ? 'week-day-today' : ''}`}>
              <span className="week-day-name">{dayLabel}</span>
              <span className={`week-day-num ${isToday ? 'week-day-num-today' : ''}`}>{num}</span>
            </div>
          )
        })}
      </div>

      {/* Time grid */}
      <div className="week-body">
        <div className="time-labels-col">
          {HOURS.map(hour => (
            <div key={hour} className="time-label">
              {String(hour).padStart(2, '0')}:00
            </div>
          ))}
        </div>

        {days.map(day => {
          const dayEvents = getEventsForDay(day)
          return (
            <div key={day.toISOString()} className="week-day-col">
              {/* Clickable hour slots */}
              {HOURS.map(hour => (
                <div
                  key={hour}
                  className="hour-slot"
                  onClick={() => handleSlotClick(day, hour)}
                />
              ))}

              {/* Events positioned absolutely */}
              {dayEvents.map(event => {
                const style = getEventStyle(event, START_HOUR, TOTAL_HOURS)
                const color = CATEGORY_COLORS[event.category]
                const bg = CATEGORY_BG[event.category]
                return (
                  <div
                    key={event.id}
                    className="week-event"
                    style={{
                      ...style,
                      borderLeft: `3px solid ${color}`,
                      background: bg,
                    }}
                    onClick={e => { e.stopPropagation(); onEventClick(event) }}
                    title={`${event.title}\n${event.startTime} – ${event.endTime}`}
                  >
                    <div className="week-event-title" style={{ color }}>{event.title}</div>
                    <div className="week-event-time">{event.startTime} – {event.endTime}</div>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
