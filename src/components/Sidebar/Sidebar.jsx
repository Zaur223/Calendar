import React from 'react'
import MiniCalendar from './MiniCalendar'
import Categories from './Categories'
import UpcomingEvents from './UpcomingEvents'
import './Sidebar.css'

export default function Sidebar({
  selectedDate,
  onSelectDate,
  events,
  hiddenCategories,
  onToggleCategory,
}) {
  return (
    <aside className="sidebar">
      <MiniCalendar selectedDate={selectedDate} onSelectDate={onSelectDate} />
      <div className="sidebar-divider" />
      <Categories hiddenCategories={hiddenCategories} onToggleCategory={onToggleCategory} />
      <div className="sidebar-divider" />
      <UpcomingEvents events={events} />
    </aside>
  )
}
