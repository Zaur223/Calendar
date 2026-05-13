import React from 'react'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../../utils/dateUtils'

const CATEGORIES = Object.keys(CATEGORY_COLORS)

export default function Categories({ hiddenCategories, onToggleCategory }) {
  return (
    <div className="categories-section">
      <h3 className="sidebar-section-title">Kategoriler</h3>
      <ul className="categories-list">
        {CATEGORIES.map(cat => {
          const hidden = hiddenCategories.includes(cat)
          return (
            <li key={cat} className="category-item">
              <button
                className={`category-toggle ${hidden ? 'category-hidden' : ''}`}
                onClick={() => onToggleCategory(cat)}
                title={hidden ? 'Göster' : 'Gizle'}
              >
                <span
                  className="category-dot"
                  style={{
                    background: hidden ? '#cbd5e0' : CATEGORY_COLORS[cat],
                  }}
                />
                <span className="category-label" style={{ opacity: hidden ? 0.45 : 1 }}>
                  {CATEGORY_LABELS[cat]}
                </span>
                <span className="category-eye">{hidden ? '○' : '●'}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
