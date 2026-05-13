import React, { useState, useCallback } from 'react'
import './App.css'

import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import CalendarHeader from './components/CalendarHeader/CalendarHeader'
import WeekView from './components/WeekView/WeekView'
import MonthView from './components/MonthView/MonthView'
import DayView from './components/DayView/DayView'
import EventModal from './components/EventModal/EventModal'

import { useEvents } from './hooks/useEvents'
import {
  formatDate,
  navigateWeek,
  navigateMonth,
  navigateDay,
} from './utils/dateUtils'

export default function App() {
  const [view, setView] = useState('week')
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [hiddenCategories, setHiddenCategories] = useState([])

  const { events, addEvent, updateEvent, deleteEvent } = useEvents()

  // Modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [modalInitialData, setModalInitialData] = useState(null)
  const [editingEvent, setEditingEvent] = useState(null)

  // Navigation
  function handleNavigate(dir) {
    setCurrentDate(prev => {
      if (view === 'week') return navigateWeek(prev, dir)
      if (view === 'month') return navigateMonth(prev, dir)
      if (view === 'day') return navigateDay(prev, dir)
      return prev
    })
  }

  function handleToday() {
    const today = new Date()
    setCurrentDate(today)
    setSelectedDate(today)
  }

  // Category toggle
  function handleToggleCategory(cat) {
    setHiddenCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  // Mini calendar date select
  function handleSelectDate(day) {
    setSelectedDate(day)
    setCurrentDate(day)
    if (view !== 'month') setView('day')
  }

  // Open modal to create
  function openCreateModal(prefill = null) {
    setEditingEvent(null)
    setModalInitialData(prefill || { date: formatDate(new Date()) })
    setModalOpen(true)
  }

  // Open modal to edit
  function openEditModal(event) {
    setEditingEvent(event)
    setModalInitialData(null)
    setModalOpen(true)
  }

  // Slot click (week/day view)
  function handleSlotClick(slotData) {
    openCreateModal(slotData)
  }

  // Day click (month view) -> open create modal
  function handleDayClick(dateStr) {
    openCreateModal({ date: dateStr })
  }

  // Save event (add or update)
  function handleSaveEvent(formData) {
    if (editingEvent) {
      updateEvent(editingEvent.id, formData)
    } else {
      addEvent(formData)
    }
  }

  function handleDeleteEvent(id) {
    deleteEvent(id)
  }

  function handleCloseModal() {
    setModalOpen(false)
    setEditingEvent(null)
    setModalInitialData(null)
  }

  return (
    <div className="app-root">
      <Navbar
        activeView={view}
        onViewChange={setView}
        onCreateClick={() => openCreateModal()}
      />
      <div className="app-body">
        <Sidebar
          selectedDate={selectedDate}
          onSelectDate={handleSelectDate}
          events={events}
          hiddenCategories={hiddenCategories}
          onToggleCategory={handleToggleCategory}
        />
        <main className="main-content">
          <div className="calendar-card">
            <CalendarHeader
              view={view}
              setView={setView}
              currentDate={currentDate}
              onNavigate={handleNavigate}
              onToday={handleToday}
            />
            <div className="calendar-view-area">
              {view === 'week' && (
                <WeekView
                  currentDate={currentDate}
                  events={events}
                  hiddenCategories={hiddenCategories}
                  onSlotClick={handleSlotClick}
                  onEventClick={openEditModal}
                />
              )}
              {view === 'month' && (
                <MonthView
                  currentDate={currentDate}
                  events={events}
                  hiddenCategories={hiddenCategories}
                  onDayClick={handleDayClick}
                  onEventClick={openEditModal}
                />
              )}
              {view === 'day' && (
                <DayView
                  currentDate={currentDate}
                  events={events}
                  hiddenCategories={hiddenCategories}
                  onSlotClick={handleSlotClick}
                  onEventClick={openEditModal}
                />
              )}
            </div>
          </div>
        </main>
      </div>

      <EventModal
        isOpen={modalOpen}
        initialData={modalInitialData}
        editEvent={editingEvent}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        onClose={handleCloseModal}
      />
    </div>
  )
}
