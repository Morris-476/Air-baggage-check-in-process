import RouteMap from './RouteMap'
import SidePanel from './SidePanel'
import './FlowSection.css'

export default function FlowSection({ currentStep, onNext, onPrev, onReset, gameSubmitted, onGameSubmit, GAME_STEP }) {
  return (
    <section className="flow-section">
      <div className="flow-map-col">
        <RouteMap currentStep={currentStep} GAME_STEP={GAME_STEP} />
      </div>
      <aside className="flow-panel-col">
        <SidePanel
          currentStep={currentStep}
          onNext={onNext}
          onPrev={onPrev}
          onReset={onReset}
          gameSubmitted={gameSubmitted}
          onGameSubmit={onGameSubmit}
          GAME_STEP={GAME_STEP}
        />
      </aside>
    </section>
  )
}
