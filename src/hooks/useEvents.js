import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { formatDate } from '../utils/dateUtils'

const STORAGE_KEY = 'takvim_events'

function getSampleEvents() {
  const today = new Date()
  const fmt = (d) => formatDate(d)
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }

  return [
    {
      id: uuidv4(),
      title: 'Haftalık Ekip Toplantısı',
      date: fmt(today),
      startTime: '09:00',
      endTime: '10:00',
      category: 'software-engineering',
      description: 'Sprint değerlendirmesi ve planlama',
    },
    {
      id: uuidv4(),
      title: 'UI/UX Tasarım İncelemesi',
      date: fmt(today),
      startTime: '11:00',
      endTime: '12:30',
      category: 'product-design',
      description: 'Yeni akış prototip gözden geçirme',
    },
    {
      id: uuidv4(),
      title: 'Kullanıcı Görüşmesi',
      date: fmt(addDays(today, 1)),
      startTime: '10:00',
      endTime: '11:00',
      category: 'user-research',
      description: 'Kullanıcı geri bildirim oturumu',
    },
    {
      id: uuidv4(),
      title: 'Pazarlama Strateji',
      date: fmt(addDays(today, 1)),
      startTime: '14:00',
      endTime: '15:30',
      category: 'marketing',
      description: 'Q3 kampanya planlaması',
    },
    {
      id: uuidv4(),
      title: 'Kod İncelemesi',
      date: fmt(addDays(today, 2)),
      startTime: '09:30',
      endTime: '11:00',
      category: 'software-engineering',
      description: 'Backend API gözden geçirme',
    },
    {
      id: uuidv4(),
      title: 'Tasarım Sistemi Güncellemesi',
      date: fmt(addDays(today, 3)),
      startTime: '13:00',
      endTime: '14:30',
      category: 'product-design',
      description: 'Bileşen kütüphanesi güncellemesi',
    },
    {
      id: uuidv4(),
      title: 'Odak Grubu',
      date: fmt(addDays(today, 4)),
      startTime: '15:00',
      endTime: '17:00',
      category: 'user-research',
      description: 'Yeni özellik araştırması',
    },
    {
      id: uuidv4(),
      title: 'Sosyal Medya Lansmanı',
      date: fmt(addDays(today, 5)),
      startTime: '10:00',
      endTime: '11:00',
      category: 'marketing',
      description: 'Yeni ürün duyurusu',
    },
  ]
}

export function useEvents() {
  const [events, setEvents] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed && parsed.length > 0) return parsed
      }
    } catch (e) {
      // ignore
    }
    return getSampleEvents()
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
    } catch (e) {
      // ignore
    }
  }, [events])

  function addEvent(eventData) {
    const newEvent = { ...eventData, id: uuidv4() }
    setEvents(prev => [...prev, newEvent])
    return newEvent
  }

  function updateEvent(id, eventData) {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...eventData } : e))
  }

  function deleteEvent(id) {
    setEvents(prev => prev.filter(e => e.id !== id))
  }

  function getEventsForDate(dateStr) {
    return events.filter(e => e.date === dateStr)
  }

  return { events, addEvent, updateEvent, deleteEvent, getEventsForDate }
}
