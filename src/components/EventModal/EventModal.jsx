import React, { useState, useEffect } from 'react'
import './EventModal.css'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../../utils/dateUtils'

const CATEGORIES = Object.keys(CATEGORY_COLORS)

const EMPTY_FORM = {
  title: '',
  date: '',
  startTime: '09:00',
  endTime: '10:00',
  category: 'software-engineering',
  description: '',
}

export default function EventModal({ isOpen, initialData, editEvent, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isOpen) {
      if (editEvent) {
        setForm({ ...editEvent })
      } else if (initialData) {
        setForm({ ...EMPTY_FORM, ...initialData })
      } else {
        setForm(EMPTY_FORM)
      }
      setErrors({})
    }
  }, [isOpen, initialData, editEvent])

  if (!isOpen) return null

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Başlık gereklidir'
    if (!form.date) errs.date = 'Tarih gereklidir'
    if (!form.startTime) errs.startTime = 'Başlangıç saati gereklidir'
    if (!form.endTime) errs.endTime = 'Bitiş saati gereklidir'
    if (form.startTime && form.endTime && form.startTime >= form.endTime) {
      errs.endTime = 'Bitiş saati, başlangıçtan sonra olmalı'
    }
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onSave(form)
    onClose()
  }

  function handleDelete() {
    if (editEvent && window.confirm('Bu etkinliği silmek istediğinize emin misiniz?')) {
      onDelete(editEvent.id)
      onClose()
    }
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-box" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2 className="modal-title">{editEvent ? 'Etkinliği Düzenle' : 'Yeni Etkinlik'}</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Kapat">✕</button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group">
            <label className="form-label">Başlık *</label>
            <input
              className={`form-input ${errors.title ? 'form-input-error' : ''}`}
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Etkinlik başlığını girin"
              autoFocus
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          {/* Date */}
          <div className="form-group">
            <label className="form-label">Tarih *</label>
            <input
              className={`form-input ${errors.date ? 'form-input-error' : ''}`}
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>

          {/* Times */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Başlangıç *</label>
              <input
                className={`form-input ${errors.startTime ? 'form-input-error' : ''}`}
                type="time"
                name="startTime"
                value={form.startTime}
                onChange={handleChange}
              />
              {errors.startTime && <span className="form-error">{errors.startTime}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Bitiş *</label>
              <input
                className={`form-input ${errors.endTime ? 'form-input-error' : ''}`}
                type="time"
                name="endTime"
                value={form.endTime}
                onChange={handleChange}
              />
              {errors.endTime && <span className="form-error">{errors.endTime}</span>}
            </div>
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label">Kategori</label>
            <div className="category-picker">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`category-option ${form.category === cat ? 'category-option-selected' : ''}`}
                  style={{
                    '--cat-color': CATEGORY_COLORS[cat],
                    borderColor: form.category === cat ? CATEGORY_COLORS[cat] : 'var(--border)',
                    background: form.category === cat ? `${CATEGORY_COLORS[cat]}18` : 'var(--white)',
                  }}
                  onClick={() => setForm(prev => ({ ...prev, category: cat }))}
                >
                  <span className="cat-dot" style={{ background: CATEGORY_COLORS[cat] }} />
                  <span style={{ color: form.category === cat ? CATEGORY_COLORS[cat] : 'var(--text-mid)' }}>
                    {CATEGORY_LABELS[cat]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Açıklama</label>
            <textarea
              className="form-textarea"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Açıklama ekleyin (isteğe bağlı)"
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="modal-actions">
            {editEvent && (
              <button type="button" className="delete-btn" onClick={handleDelete}>
                Sil
              </button>
            )}
            <div className="modal-actions-right">
              <button type="button" className="cancel-btn" onClick={onClose}>
                İptal
              </button>
              <button type="submit" className="save-btn">
                {editEvent ? 'Güncelle' : 'Kaydet'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
