export interface Point { x: number; y: number }

export interface Candidate {
  kind: string
  confidence: number
  boundingBox: { x: number; y: number; w: number; h: number }
}

export interface RecognizeContext {
  startedOnPort?: boolean
  profile?: string
}
