import {
  ExerciseMuscleMap,
  getExerciseTargets,
  MuscleMap,
  type ExerciseId,
  type MuscleGroup
} from 'react-muscle-map'
import BarbellFullSquatMuscleMap from 'react-muscle-map/exercises/Barbell_Full_Squat'

const exerciseId: ExerciseId = 'Barbell_Full_Squat'
const primaryMuscles: MuscleGroup[] = ['quadriceps']

getExerciseTargets(exerciseId)

const examples = (
  <>
    <ExerciseMuscleMap exerciseId={exerciseId} className="map" style={{ '--muscle-body-color': '#ddd' }} />
    <MuscleMap
      primaryMuscles={primaryMuscles}
      secondaryMuscles={['glutes']}
      style={{
        width: 240,
        '--muscle-body-color': '#112f49',
        '--muscle-outline-color': '#395872',
        '--muscle-inactive-color': '#476884',
        '--muscle-primary-color': '#ff534b',
        '--muscle-secondary-color': '#7790e5',
        '--muscle-quadriceps-color': 'crimson',
        '--muscle-lower-back-color': 'var(--accent)'
      }}
    />
    <BarbellFullSquatMuscleMap idPrefix="squat" style={{ '--muscle-glutes-color': 'orange' }} />
  </>
)

// @ts-expect-error Unknown exercise IDs must fail at compile time.
const invalidExercise = <ExerciseMuscleMap exerciseId="Not_An_Exercise" />

// @ts-expect-error Only supported muscle names can be used for muscle colors.
const invalidColor = <MuscleMap style={{ '--muscle-leg-color': 'red' }} />

export { examples, invalidExercise }
