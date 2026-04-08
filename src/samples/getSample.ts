import type { FC } from 'react'
import { SAMPLE_REGISTRY } from './sampleRegistry'

export function getSample(id: string): FC | undefined {
  return SAMPLE_REGISTRY[id]
}
