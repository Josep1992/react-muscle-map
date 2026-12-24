# React Muscle Map

Themeable inline SVG muscle maps for all 873 exercises in `free-exercise-db`.

The package also includes the complete image-free exercise dataset as aggregate and per-exercise JSON exports.

## Installation

```sh
npm install react-muscle-map
```

React 18 or newer is required as a peer dependency.

## Quick start

Import the component and stylesheet:

```jsx
import { ExerciseMuscleMap } from 'react-muscle-map'
import 'react-muscle-map/styles.css'

export function MusclePreview() {
  return <ExerciseMuscleMap exerciseId="Barbell_Full_Squat" />
}
```

## Exercise ID API

Use the dataset-aware component when an exercise ID is available. TypeScript accepts only known exercise IDs.

```jsx
import { ExerciseMuscleMap } from 'react-muscle-map'
import 'react-muscle-map/styles.css'

<ExerciseMuscleMap exerciseId="Barbell_Full_Squat" />
```

Unknown IDs throw a clear runtime error for untyped JavaScript consumers.

## Tree-shakable exercise components

All exercise-specific wrappers are available as subpath imports. These imports avoid including the complete 873-entry registry.

```jsx
import BarbellFullSquatMuscleMap from 'react-muscle-map/exercises/Barbell_Full_Squat'

<BarbellFullSquatMuscleMap />
```

## Custom muscle targets

```jsx
import { MuscleMap } from 'react-muscle-map'
import 'react-muscle-map/styles.css'

export function ExerciseMuscles({ exercise }) {
  return (
    <MuscleMap
      primaryMuscles={exercise.primaryMuscles}
      secondaryMuscles={exercise.secondaryMuscles}
      title={`${exercise.name} muscle map`}
    />
  )
}
```

## Theming

Set `--muscle-body-color` to change the front and back silhouettes without changing the muscle highlights. All components accept these CSS variables through the React `style` prop, including in TypeScript.

```jsx
<ExerciseMuscleMap
  exerciseId="Barbell_Full_Squat"
  style={{ '--muscle-body-color': '#d2d8e0' }}
/>
```

You can also set the colors on a parent element to theme multiple maps.

```css
.dark-theme .muscle-map {
  --muscle-body-color: #253447;
  --muscle-primary-color: #a78bfa;
  --muscle-secondary-color: #6d5cae;
  --muscle-inactive-color: #4b5563;
  --muscle-outline-color: #111827;
}
```

| Variable | Default | Controls |
| --- | --- | --- |
| `--muscle-body-color` | `#e0e4ea` | Both silhouettes behind the muscles |
| `--muscle-primary-color` | `#2447c6` | Primary targets |
| `--muscle-secondary-color` | `#7790e5` | Secondary targets |
| `--muscle-inactive-color` | `#b9bcc3` | Resting muscles and shin detail |
| `--muscle-outline-color` | No outer stroke, `#aeb6c1` at the jaw and nape | Silhouette outline and neck line |

To target the silhouettes directly, use `.muscle-map__body`. Add `[data-side="front"]` or `[data-side="back"]` to style just one view. To make the entire resting figure a single color, set the body and inactive colors to the same value and the outline to `none`.

Every rendered muscle region has a readable instance-scoped ID, a stable `data-muscle` value, and a `data-state` of `primary`, `secondary`, or `inactive`. The SVG remains inline so application themes can style it without regenerating assets.

The combined front and back SVG has a 4:5 aspect ratio. All 19 muscle groups have dedicated paths. The hands blend into the silhouette until highlighted.

### Individual muscle colors

Use `--muscle-<name>-color` to set a color for any of the 19 groups. Replace spaces with hyphens, as in `--muscle-lower-back-color`. The override applies to both views and takes priority over primary, secondary and inactive colors. It leaves the exercise targets unchanged. Remove the variable to restore the normal state color.

```css
.upper-body {
  --muscle-chest-color: #ff534b;
  --muscle-shoulders-color: #ff928c;
}
```

```jsx
<MuscleMap className="upper-body" primaryMuscles={['chest', 'shoulders']} />
```

The same variables work in the React `style` prop on every map component.

## Public API

- `ExerciseMuscleMap`
- `MuscleMap`
- `exerciseTargets`
- `getExerciseTargets`
- `MUSCLE_GROUPS`
- `getMuscleState`
- `validateMuscleGroups`
- `toMuscleId`

The package includes ESM, CommonJS, source maps, CSS, and TypeScript declarations.

## Datasets

Import the complete image-free dataset:

```js
import exercises from 'react-muscle-map/datasets/exercises.json'
```

Import one exercise without loading the complete dataset:

```js
import barbellFullSquat from 'react-muscle-map/datasets/exercises/Barbell_Full_Squat'
```

The integrity manifest is also exported:

```js
import datasetManifest from 'react-muscle-map/datasets/manifest.json'
```

TypeScript projects importing JSON should enable `resolveJsonModule`. Runtime JSON import syntax depends on the target runtime; bundlers generally handle these exports directly.

## Attribution

The exercise metadata distributed with this library is derived from [free-exercise-db](https://github.com/yuhonas/free-exercise-db), an open public-domain exercise dataset maintained by [yuhonas](https://github.com/yuhonas) and its contributors.

`free-exercise-db` is released under the [Unlicense](https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE.md). This library preserves that public-domain license and does not claim ownership of the upstream exercise names, instructions, classifications, or muscle metadata.

Please retain this attribution when redistributing the packaged datasets.

## Development

Run the validation suite with

```sh
npm test
```

Regenerate the complete component and dataset set with:

```sh
npm run generate
npm run check:generated
```

Build and validate the publishable package with:

```sh
npm install
npm run prepack
```

Run `npm run sandbox` and open `http://127.0.0.1:5173/sandbox.html` to preview every muscle group and try different body colors.
