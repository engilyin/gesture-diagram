/**
 * $1 Protractor Unistroke Recognizer
 * Based on: Wobbrock, Wilson & Li (2007)
 * Reference: http://depts.washington.edu/acelab/proj/dollar/
 * Adapted to TypeScript. Zero external dependencies.
 */
import type { Point } from './types'

const NUM_POINTS = 64
const SQUARE_SIZE = 250
const ORIGIN: Point = { x: 0, y: 0 }

export function resample(points: Point[], n: number): Point[] {
  if (points.length === 0) return []
  const total = pathLength(points)
  const interval = total / (n - 1)
  let d = 0
  const result: Point[] = [{ ...points[0] }]
  let pts = points.map(p => ({ ...p }))

  for (let i = 1; i < pts.length; i++) {
    const dist = distance(pts[i - 1], pts[i])
    if (d + dist >= interval) {
      const t = (interval - d) / dist
      const q: Point = {
        x: pts[i - 1].x + t * (pts[i].x - pts[i - 1].x),
        y: pts[i - 1].y + t * (pts[i].y - pts[i - 1].y),
      }
      result.push(q)
      pts = [q, ...pts.slice(i)]
      i = 0
      d = 0
    } else {
      d += dist
    }
  }

  while (result.length < n) result.push({ ...pts[pts.length - 1] })
  return result.slice(0, n)
}

export function indicativeAngle(points: Point[]): number {
  const c = centroid(points)
  return Math.atan2(c.y - points[0].y, c.x - points[0].x)
}

export function rotateBy(points: Point[], angle: number): Point[] {
  const c = centroid(points)
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return points.map(p => ({
    x: (p.x - c.x) * cos - (p.y - c.y) * sin + c.x,
    y: (p.x - c.x) * sin + (p.y - c.y) * cos + c.y,
  }))
}

export function scaleTo(points: Point[], size: number): Point[] {
  const bbox = boundingBox(points)
  const scale = size / Math.max(bbox.w, bbox.h, 1)
  return points.map(p => ({ x: p.x * scale, y: p.y * scale }))
}

export function translateTo(points: Point[], target: Point): Point[] {
  const c = centroid(points)
  return points.map(p => ({ x: p.x + target.x - c.x, y: p.y + target.y - c.y }))
}

export function vectorize(points: Point[]): number[] {
  let sum = 0
  const vec: number[] = []
  for (const p of points) {
    vec.push(p.x)
    vec.push(p.y)
    sum += p.x * p.x + p.y * p.y
  }
  const mag = Math.sqrt(sum)
  return mag > 0 ? vec.map(v => v / mag) : vec
}

export function optimalCosineDistance(v1: number[], v2: number[]): number {
  let a = 0
  let b = 0
  for (let i = 0; i < v1.length; i += 2) {
    a += v1[i] * v2[i] + v1[i + 1] * v2[i + 1]
    b += v1[i] * v2[i + 1] - v1[i + 1] * v2[i]
  }
  if (a === 0 && b === 0) return Math.PI / 2
  const angle = Math.atan(b / a)
  return Math.acos(Math.max(-1, Math.min(1, a * Math.cos(angle) + b * Math.sin(angle))))
}

/** Normalize a raw stroke to a 64-point, origin-centered, unit vector. */
export function normalizeStroke(raw: Point[]): number[] {
  if (raw.length < 2) return new Array(NUM_POINTS * 2).fill(0)
  let pts = resample(raw, NUM_POINTS)
  const angle = indicativeAngle(pts)
  pts = rotateBy(pts, -angle)
  pts = scaleTo(pts, SQUARE_SIZE)
  pts = translateTo(pts, ORIGIN)
  return vectorize(pts)
}

function pathLength(points: Point[]): number {
  let d = 0
  for (let i = 1; i < points.length; i++) d += distance(points[i - 1], points[i])
  return d
}

function distance(a: Point, b: Point): number {
  return Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2)
}

function centroid(points: Point[]): Point {
  if (points.length === 0) return { x: 0, y: 0 }
  const x = points.reduce((s, p) => s + p.x, 0) / points.length
  const y = points.reduce((s, p) => s + p.y, 0) / points.length
  return { x, y }
}

function boundingBox(points: Point[]): { x: number; y: number; w: number; h: number } {
  const xs = points.map(p => p.x)
  const ys = points.map(p => p.y)
  const minX = Math.min(...xs), maxX = Math.max(...xs)
  const minY = Math.min(...ys), maxY = Math.max(...ys)
  return { x: minX, y: minY, w: maxX - minX || 1, h: maxY - minY || 1 }
}
