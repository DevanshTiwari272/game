import { motion } from 'framer-motion'
import { formatTime } from '../utils/format'

export default function Results({ playerName, seconds, wrongClicks, correctClicks, onPlayAgain, onRestart }) {
  const totalClicks = correctClicks + wrongClicks
  const accuracy = totalClicks === 0 ? 100 : Math.round((correctClicks / totalClicks) * 100)

  return (
    <div className="results-screen">
      <motion.div
        className="results-card card-torn"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <span className="eyebrow">Round complete</span>
        <h1 className="results-title">Congratulations, {playerName}!</h1>
        <p className="results-copy">Every camouflaged club member has been spotted.</p>

        <div className="results-stats">
          <div className="results-stat">
            <span className="results-stat-value topbar-mono">{formatTime(seconds)}</span>
            <span className="results-stat-label">Time</span>
          </div>
          <div className="results-stat">
            <span className="results-stat-value topbar-mono">{wrongClicks}</span>
            <span className="results-stat-label">Wrong Clicks</span>
          </div>
          <div className="results-stat">
            <span className="results-stat-value topbar-mono">{accuracy}%</span>
            <span className="results-stat-label">Accuracy</span>
          </div>
        </div>

        <div className="results-actions">
          <motion.button className="btn btn-primary" onClick={onPlayAgain} whileTap={{ scale: 0.96 }}>
            Play Again
          </motion.button>
          <motion.button className="btn btn-ghost" onClick={onRestart} whileTap={{ scale: 0.96 }}>
            Restart
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
