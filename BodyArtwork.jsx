import { getMuscleState, toMuscleId } from './muscleMap.mjs'

function PairedPaths({ path }) {
  return (
    <>
      <path d={path} />
      <path d={path} transform="scale(-1 1)" />
    </>
  )
}

export default function BodyArtwork({ artwork, side, idPrefix, primaryMuscles, secondaryMuscles }) {
  const prefix = `${idPrefix}-${side}`

  return (
    <g>
      <path
        id={`${prefix}-body`}
        className="muscle-map__body"
        data-side={side}
        d={artwork.body}
      />
      <path className="muscle-map__jaw" d={artwork.jaw} strokeWidth="1.6" strokeLinecap="round" />
      {artwork.shin && (
        <g className="muscle-map__detail">
          <PairedPaths path={artwork.shin} />
        </g>
      )}
      {Object.entries(artwork.muscles).map(([muscle, path]) => (
        <g
          key={muscle}
          id={`${prefix}-${toMuscleId(muscle)}`}
          className="muscle-map__group"
          data-muscle={muscle}
          data-side={side}
          data-state={getMuscleState({ muscle, primaryMuscles, secondaryMuscles })}
          data-geometry="supplied"
          fill={`var(--${toMuscleId(muscle)}-color, currentColor)`}
        >
          <PairedPaths path={path} />
        </g>
      ))}
    </g>
  )
}
