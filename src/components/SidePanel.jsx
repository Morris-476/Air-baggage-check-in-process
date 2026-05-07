import { STEPS } from '../data/steps'
import { STEP_ICONS, STEP_ZONE_COLOR } from '../data/stepIcons'
import SecurityGame from './SecurityGame'
import './SidePanel.css'

function hexToRgba(hex, alpha) {
  if (!hex) return `rgba(245,166,35,${alpha})`
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

const ZONE_NAMES = [
  null,
  '報到大廳', '報到大廳', '報到大廳',
  '行李安檢', '行李安檢',
  '智慧分揀', '智慧分揀',
  '組裝備載', '組裝備載',
  '機坪貨艙', '機坪貨艙', '機坪貨艙',
]

export default function SidePanel({ currentStep, onNext, onPrev, onReset, gameSubmitted, onGameSubmit, GAME_STEP }) {
  const step = currentStep > 0 ? STEPS[currentStep - 1] : null
  const isLast = currentStep === 12
  const isGameStep = currentStep === GAME_STEP
  const nextBlocked = isGameStep && !gameSubmitted
  const zoneColor = currentStep > 0 ? STEP_ZONE_COLOR[currentStep] : null
  const zoneName = currentStep > 0 ? ZONE_NAMES[currentStep] : null

  return (
    <div className="side-panel">
      <div className="panel-inner">

        {/* ── Intro (step 0) ── */}
        {currentStep === 0 && (
          <div className="panel-intro">
            <p className="panel-flight-num">BR 855 ・ TPE → NRT</p>
            <h2 className="panel-intro-title">準備出發</h2>
            <p className="panel-intro-body">
              你知道行李從報到櫃台交出去的那一刻起，
              會經歷 <strong>12 個關卡</strong>才能抵達飛機的貨艙嗎？
              <br /><br />
              點擊下一關，跟著你的行李一起出發。
            </p>
            <div className="panel-stats">
              <div className="stat-item">
                <span className="stat-num">12</span>
                <span className="stat-label">作業關卡</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num">1</span>
                <span className="stat-label">互動遊戲</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num">~45</span>
                <span className="stat-label">分鐘（實際）</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Step content ── */}
        {step && (
          <div className="panel-step">

            {/* Full-bleed icon header */}
            <div
              className="panel-icon-header"
              style={{
                background: `linear-gradient(155deg, ${hexToRgba(zoneColor, 0.30)} 0%, rgba(250,248,240,0.85) 100%)`,
                borderBottom: `1px solid ${hexToRgba(zoneColor, 0.32)}`,
              }}
            >
              <svg viewBox="-52 -60 104 116" className="panel-icon-svg" aria-hidden="true">
                {STEP_ICONS[currentStep]}
              </svg>
              <span className="panel-icon-bg-num" aria-hidden="true">
                {String(currentStep).padStart(2, '0')}
              </span>
            </div>

            {/* Zone chip + step counter */}
            <div className="panel-step-meta">
              <span className="step-counter">
                STEP <span className="step-num">{String(currentStep).padStart(2, '0')}</span> / 12
              </span>
              {zoneName && (
                <span
                  className="step-zone-chip"
                  style={{
                    color: hexToRgba(zoneColor, 0.9),
                    borderColor: hexToRgba(zoneColor, 0.35),
                    background: hexToRgba(zoneColor, 0.08),
                  }}
                >
                  {zoneName}
                </span>
              )}
              {step.hasGame && (
                <span className="step-game-badge">◆ 互動遊戲</span>
              )}
            </div>

            <h2 className="panel-step-title">{step.name}</h2>

            {/* Description with left accent border */}
            <div
              className="panel-step-desc-wrap"
              style={{ borderLeftColor: hexToRgba(zoneColor, 0.5) }}
            >
              <p className="panel-step-desc">{step.description}</p>
            </div>

            {/* Large watermark illustration behind content */}
            <div className="panel-step-watermark" aria-hidden="true">
              <svg viewBox="-52 -60 104 116" className="panel-watermark-svg">
                {STEP_ICONS[currentStep]}
              </svg>
            </div>

            {isGameStep && (
              <div className="panel-game-wrap">
                <SecurityGame onSubmit={onGameSubmit} />
              </div>
            )}
          </div>
        )}

        {/* ── End state ── */}
        {isLast && (
          <div className="panel-end">
            <p className="panel-end-icon" aria-hidden="true">✈</p>
            <p className="panel-end-title">行李已抵達貨艙</p>
            <p className="panel-end-body">
              恭喜！你的行李已完成所有 12 個關卡，
              安全裝載於飛機貨艙，等待起飛。
            </p>
          </div>
        )}
      </div>

      {/* ── Footer ── */}
      <div className="panel-footer">
        <div className="panel-footer-btns">
          <button
            className="prev-btn"
            onClick={onPrev}
            disabled={currentStep === 0}
            aria-label="上一關"
          >
            ←
          </button>

          {!isLast ? (
            <button
              className={`next-btn ${nextBlocked ? 'blocked' : ''}`}
              onClick={onNext}
              disabled={nextBlocked}
            >
              {currentStep === 0 ? '開始' : '下一關'}
              {!nextBlocked && <span className="next-arrow">→</span>}
              {nextBlocked && <span className="next-lock">請先完成遊戲</span>}
            </button>
          ) : (
            <>
              <div className="done-badge">
                <span>✓ 全程完成</span>
              </div>
              <button className="reset-btn" onClick={onReset}>
                返回開頭 ↑
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
