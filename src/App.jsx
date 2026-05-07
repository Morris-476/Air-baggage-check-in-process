import { useState, useRef } from 'react'
import Hero from './components/Hero'
import FlowSection from './components/FlowSection'
import './App.css'

const GAME_STEP = 5

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [gameSubmitted, setGameSubmitted] = useState(false)
  const flowRef = useRef(null)

  const handleStart = () => {
    flowRef.current?.scrollIntoView({ behavior: 'smooth' })
    setCurrentStep(1)
  }

  const handleReset = () => {
    setCurrentStep(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNext = () => {
    if (currentStep === GAME_STEP && !gameSubmitted) return
    if (currentStep < 12) setCurrentStep(prev => prev + 1)
  }

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1)
  }

  return (
    <div className="app">
      <Hero onStart={handleStart} />
      <div ref={flowRef}>
        <FlowSection
          currentStep={currentStep}
          onNext={handleNext}
          onPrev={handlePrev}
          onReset={handleReset}
          gameSubmitted={gameSubmitted}
          onGameSubmit={() => setGameSubmitted(true)}
          GAME_STEP={GAME_STEP}
        />
      </div>
    </div>
  )
}

export default App
