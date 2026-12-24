import { useId } from 'react'
import BodyArtwork from './BodyArtwork.jsx'
import { backArtwork, frontArtwork } from './bodyPaths.mjs'
import './muscle-map.css'

export default function MuscleMap({
  primaryMuscles = [],
  secondaryMuscles = [],
  className = '',
  title = 'Muscle map',
  idPrefix,
  ...svgProps
}) {
  const generatedId = useId().replaceAll(':', '')
  const resolvedIdPrefix = idPrefix ?? `muscle-map-${generatedId}`
  const titleId = `${resolvedIdPrefix}-title`
  const artworkProps = { idPrefix: resolvedIdPrefix, primaryMuscles, secondaryMuscles }

  return (
    <svg
      {...svgProps}
      className={`muscle-map ${className}`.trim()}
      viewBox="-200 0 800 1000"
      fill="none"
      role="img"
      aria-labelledby={titleId}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={titleId}>{title}</title>
      <BodyArtwork {...artworkProps} side="front" artwork={frontArtwork} />
      <g transform="translate(400 0)">
        <BodyArtwork {...artworkProps} side="back" artwork={backArtwork} />
      </g>
    </svg>
  )
}
