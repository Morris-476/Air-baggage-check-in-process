import { useState } from 'react'
import { GAME_ITEMS } from '../data/gameItems'
import './SecurityGame.css'

export default function SecurityGame({ onSubmit }) {
  const [checked, setChecked] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const toggle = (id) => {
    if (submitted) return
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSubmit = () => {
    if (submitted) return
    setSubmitted(true)
    onSubmit()
  }

  const selectedForbidden = GAME_ITEMS.filter(item => item.forbidden && checked[item.id])
  const passed = submitted && selectedForbidden.length === 0

  return (
    <div className="game">
      <div className="game-header">
        <p className="game-label">EDS 掃描前 ── 互動挑戰</p>
        <h3 className="game-title">打包行李挑戰</h3>
        <p className="game-desc">
          選出你打算放進<strong>托運行李</strong>的物品，
          再送出行李，看看你能不能通過安檢！
        </p>
      </div>

      <ul className="game-list">
        {GAME_ITEMS.map(item => {
          const isChecked = !!checked[item.id]
          const isBad = submitted && item.forbidden && isChecked
          const isGood = submitted && !item.forbidden && isChecked

          return (
            <li
              key={item.id}
              className={`game-item ${isChecked ? 'checked' : ''} ${isBad ? 'bad' : ''} ${isGood ? 'good' : ''}`}
              onClick={() => toggle(item.id)}
            >
              <span className="game-checkbox" aria-hidden="true">
                {isChecked ? '■' : '□'}
              </span>
              <span className="game-item-name">{item.name}</span>
              {isBad && <span className="game-badge-bad">✕ 違禁</span>}
              {isGood && <span className="game-badge-ok">✓</span>}
            </li>
          )
        })}
      </ul>

      {!submitted && (
        <button className="game-submit-btn" onClick={handleSubmit}>
          送出行李　→
        </button>
      )}

      {submitted && (
        <div className="game-result">
          {passed ? (
            <div className="game-result-pass">
              <p className="result-title">通過安檢！</p>
              <p className="result-body">你選擇的物品全部符合托運規定，行李順利進入後台流程。</p>
            </div>
          ) : (
            <div className="game-result-fail">
              <p className="result-title">發現違禁品！</p>
              <p className="result-body">以下物品不得放入托運行李，請在下次旅行前注意：</p>
              <ul className="violation-list">
                {selectedForbidden.map(item => (
                  <li key={item.id} className="violation-item">
                    <span className="violation-name">{item.name}</span>
                    <span className="violation-reason">{item.reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="game-continue-hint">可繼續點選「下一關」繼續流程。</p>
        </div>
      )}
    </div>
  )
}
