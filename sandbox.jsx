import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import MuscleMap from './MuscleMap.jsx'
import { MUSCLE_GROUPS, toMuscleId } from './muscleMap.mjs'
import './sandbox.css'

const themeControls = [
  { label: 'Body color', variable: '--muscle-body-color', fallback: '#e0e4ea' },
  { label: 'Muscle color', variable: '--muscle-primary-color', fallback: '#2447c6' },
  { label: 'Inactive color', variable: '--muscle-inactive-color', fallback: '#b9bcc3' }
]

function MapCard({ muscle, colors, onColorChange }) {
  const variable = `--${toMuscleId(muscle)}-color`
  const highlight = colors['--muscle-primary-color'] ?? '#2447c6'

  return (
    <article className="map-card" style={{ [variable]: colors[variable] }}>
      <div className="card-heading">
        <h2>{muscle}</h2>
        <input
          type="color"
          aria-label={`${muscle} color`}
          value={colors[variable] ?? highlight}
          onChange={(event) => onColorChange(variable, event.target.value)}
        />
      </div>
      <MuscleMap primaryMuscles={[muscle]} title={`${muscle} muscle map`} />
    </article>
  )
}

function Sandbox() {
  const [colors, setColors] = useState({})
  const theme = Object.fromEntries(themeControls.map(({ variable }) => [variable, colors[variable]]))

  function changeColor(variable, value) {
    setColors((current) => ({ ...current, [variable]: value }))
  }

  return (
    <main>
      <header>
        <p className="eyebrow">Local visual review</p>
        <h1>Muscle map SVG gallery</h1>
        <p>Set the colors for all maps, or use a card’s swatch to change just that muscle.</p>
      </header>

      <div className="theme-controls">
        {themeControls.map(({ label, variable, fallback }) => (
          <label key={variable}>
            {label}
            <input
              type="color"
              value={colors[variable] ?? fallback}
              onChange={(event) => changeColor(variable, event.target.value)}
            />
          </label>
        ))}
        <button type="button" disabled={!Object.keys(colors).length} onClick={() => setColors({})}>
          Reset
        </button>
      </div>

      <section className="gallery" aria-label="Muscle map previews" style={theme}>
        {MUSCLE_GROUPS.map((muscle) => (
          <MapCard key={muscle} muscle={muscle} colors={colors} onColorChange={changeColor} />
        ))}
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<Sandbox />)
