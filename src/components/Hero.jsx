import './Hero.css'

export default function Hero({ onStart }) {
  return (
    <section className="hero">
      <div className="hero-grid" />
      <div className="hero-atmo" />

      {/* ── Left: text ── */}
      <div className="hero-content">
        <p className="hero-eyebrow">TAOYUAN INTERNATIONAL AIRPORT</p>
        <h1 className="hero-title">你的行李<br />去哪了？</h1>
        <p className="hero-subtitle">探索行李從秤重到抵達貨艙的 12 個關卡</p>
        <p className="hero-body">
          你知道行李從報到櫃台交出去的那一刻起，<br />
          會歷經自動掃描、安全複查、智慧分揀，<br />
          最後才安全抵達飛機的貨艙嗎？
        </p>
        <button className="hero-btn" onClick={onStart}>
          開始探索
          <span className="hero-btn-arrow">→</span>
        </button>
      </div>

      {/* ── Right: plane illustration ── */}
      <div className="hero-plane-col">
        <img
          src="/plane.webp"
          className="hero-plane"
          alt=""
          aria-hidden="true"
        />
      </div>

      <div className="hero-bottom-bar">
        <span>BAGGAGE JOURNEY</span>
        <span>12 STAGES</span>
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  )
}
