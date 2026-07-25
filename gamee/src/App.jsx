import { useState } from 'react'
import StartScreen from './components/StartScreen'
import Game from './components/Game'
import { levels } from './data/levels'

export default function App() {
  const [playerName, setPlayerName] = useState(null)
  // Bumping this key forces Game to fully remount on "Restart".
  const [sessionKey, setSessionKey] = useState(0)

  const handleStart = (name) => {
    setPlayerName(name)
  }

  const handleRestartToStart = () => {
    setPlayerName(null)
    setSessionKey((k) => k + 1)
  }

  return (
    <div className="app-shell">
      {playerName ? (
        <Game key={sessionKey} playerName={playerName} levels={levels} onRestart={handleRestartToStart} />
      ) : (
        <StartScreen onStart={handleStart} levelCount={levels.length} />
      )}
    </div>
  )
}
