import React from 'react'
import './Navbar.css'

export default function Navbar({ activeView, onViewChange, onCreateClick }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">
          <span className="logo-icon">📅</span>
          <span className="logo-text">Plan</span>
        </div>
        <div className="navbar-tabs">
          <button
            className={`nav-tab ${activeView !== 'analytics' ? '' : ''}`}
            onClick={() => {}}
          >
            Gösterge Paneli
          </button>
          <button
            className="nav-tab nav-tab-active"
            onClick={() => {}}
          >
            Takvim
          </button>
          <button
            className="nav-tab"
            onClick={() => {}}
          >
            Analizler
          </button>
        </div>
      </div>
      <div className="navbar-right">
        <button className="create-btn" onClick={onCreateClick}>
          <span className="create-icon">+</span>
          Oluştur
        </button>
        <div className="navbar-avatar">
          <span>AY</span>
        </div>
      </div>
    </nav>
  )
}
