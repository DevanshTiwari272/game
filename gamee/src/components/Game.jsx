import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TopBar from './TopBar'
import ImageScene from './ImageScene'
import MemberPopup from './MemberPopup'
import Results from './Results'

const WRONG_CLICK_PENALTY_SECONDS = 3

export default function Game({ playerName, levels, onRestart }) {
  const [levelIndex, setLevelIndex] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [wrongClicks, setWrongClicks] = useState(0)
  const [correctClicks, setCorrectClicks] = useState(0)
  const [showPopup, setShowPopup] = useState(false)
  const [finished, setFinished] = useState(false)

  const running = !showPopup && !finished

  useEffect(() => {
    if (!running) return undefined
    const interval = window.setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(interval)
  }, [running])

  const currentLevel = levels[levelIndex]
  const isFinalLevel = levelIndex === levels.length - 1

  const handleWrongClick = () => {
    setWrongClicks((n) => n + 1)
    setSeconds((s) => s + WRONG_CLICK_PENALTY_SECONDS)
  }

  const handleFound = () => {
    setCorrectClicks((n) => n + 1)
    setShowPopup(true)
  }

  const handleNext = () => {
    setShowPopup(false)
    if (isFinalLevel) {
      setFinished(true)
    } else {
      setLevelIndex((i) => i + 1)
    }
  }

  const resetProgress = () => {
    setLevelIndex(0)
    setSeconds(0)
    setWrongClicks(0)
    setCorrectClicks(0)
    setShowPopup(false)
    setFinished(false)
  }

  if (finished) {
    return (
      <Results
        playerName={playerName}
        seconds={seconds}
        wrongClicks={wrongClicks}
        correctClicks={correctClicks}
        onPlayAgain={resetProgress}
        onRestart={onRestart}
      />
    )
  }

  return (
    <div className="game-screen">
      <TopBar
        playerName={playerName}
        levelIndex={levelIndex}
        levelCount={levels.length}
        seconds={seconds}
        wrongClicks={wrongClicks}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentLevel.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="game-scene-wrap"
        >
          <ImageScene level={currentLevel} onFound={handleFound} onWrongClick={handleWrongClick} />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showPopup && (
          <MemberPopup member={currentLevel.member} isFinalLevel={isFinalLevel} onNext={handleNext} />
        )}
      </AnimatePresence>
    </div>
  )
}
