import { useState } from 'react'
import { getSample } from './getSample'
import './samples.css'

type Props = {
  sampleId: string
  interactHint: string
}

export function ComponentSample({ sampleId, interactHint }: Props) {
  const [showHint, setShowHint] = useState(false)
  const Demo = getSample(sampleId)

  return (
    <div className="comp-sample">
      <p className="sample-label">Interactive preview</p>
      <div
        className={
          sampleId === 'modal' ||
          sampleId === 'drawer' ||
          sampleId === 'lightbox' ||
          sampleId === 'mega-menu'
            ? 'sample-canvas sample-canvas--tall'
            : 'sample-canvas'
        }
      >
        {Demo ? (
          <Demo />
        ) : (
          <div className="d-empty">No preview for this id.</div>
        )}
      </div>
      <button
        type="button"
        className="sample-reveal"
        onClick={() => setShowHint((h) => !h)}
        aria-expanded={showHint}
      >
        {showHint ? 'Hide what this does' : 'What happens when you use this?'}
      </button>
      {showHint ? <p className="interact-hint">{interactHint}</p> : null}
    </div>
  )
}
