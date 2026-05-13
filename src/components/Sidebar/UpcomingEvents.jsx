import React from 'react'
import { daysUntil, CATEGORY_COLORS, CATEGORY_LABELS, parseDate, formatDate } from '../../utils/dateUtils'

export default function UpcomingEvents({ events }) {
  const today = formatDate(new Date())

  const upcoming = events
    .filter(e => {
      const diff = daysUntil(e.date)
      return diff >= 0
    })
    .sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date)
      if (dateCompare !== 0) return dateCompare
      return a.startTime.localeCompare(b.startTime)
    })
    .slice(0, 5)

  return (
    <div className="upcoming-section">
      <h3 className="sidebar-section-title">Yaklaşan Etkinlikler</h3>
      {upcoming.length === 0 ? (
        <p className="upcoming-empty">Yaklaşan etkinlik yok</p>
      ) : (
        <ul className="upcoming-list">
          {upcoming.map(event => {
            const diff = daysUntil(event.date)
            const label = diff === 0 ? 'Bugün!' : `${diff} gün kaldı`
            const color = CATEGORY_COLORS[event.category]
            return (
              <li key={event.id} className="upcoming-item">
                <div className="upcoming-dot-line">
                  <span className="upcoming-dot" style={{ background: color }} />
                  <div className="upcoming-connector" />
                </div>
                <div className="upcoming-info">
                  <div className="upcoming-title">{event.title}</div>
                  <div className="upcoming-meta">
                    <span className="upcoming-time">{event.startTime} – {event.endTime}</span>
                    <span
                      className={`upcoming-badge ${diff === 0 ? 'upcoming-badge-today' : ''}`}
                      style={diff === 0 ? {} : { background: `${color}18`, color }}
                    >
                      {label}
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
