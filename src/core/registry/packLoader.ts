import { shapeRegistry } from './ShapeRegistry'
import { registryEvents } from './registryEvents'
import type { ShapePackManifest, ShapeDefinition } from '../../types/shapes'

const MAX_MANIFEST_BYTES = 2 * 1024 * 1024 // 2 MB

/** Load and register a shape pack from a URL. */
export async function loadShapePack(url: string): Promise<void> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Failed to fetch shape pack (${response.status}): ${url}`)
  }

  const contentLength = response.headers.get('content-length')
  if (contentLength && parseInt(contentLength, 10) > MAX_MANIFEST_BYTES) {
    throw new Error(`Shape pack too large (>${MAX_MANIFEST_BYTES} bytes): ${url}`)
  }

  const raw = await response.json() as unknown
  await loadShapePackFromManifest(raw)
}

/** Validate and register a shape pack from an inline manifest object. */
export async function loadShapePackFromManifest(raw: unknown): Promise<void> {
  const manifest = validateManifest(raw)
  shapeRegistry.registerPack(manifest)
  registryEvents.emitRegistered(manifest.name)
}

/** Unregister all shapes from a named pack. */
export function unloadShapePack(packName: string): void {
  shapeRegistry.unregisterPack(packName)
  registryEvents.emitUnregistered(packName)
}

function validateManifest(raw: unknown): ShapePackManifest {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error('Shape pack manifest must be an object')
  }
  const m = raw as Record<string, unknown>

  if (typeof m.name !== 'string') throw new Error('Shape pack manifest missing "name" string')
  if (typeof m.version !== 'string') throw new Error('Shape pack manifest missing "version" string')
  if (typeof m.license !== 'string') throw new Error('Shape pack manifest missing "license" string')
  if (!Array.isArray(m.shapes)) throw new Error('Shape pack manifest missing "shapes" array')
  if (m.shapes.length === 0) throw new Error('Shape pack manifest has empty "shapes" array')

  for (const shape of m.shapes as unknown[]) {
    validateShapeDefinition(shape, m.name as string)
  }

  return m as unknown as ShapePackManifest
}

function validateShapeDefinition(raw: unknown, packName: string): void {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error(`Shape in pack "${packName}" is not an object`)
  }
  const s = raw as Record<string, unknown>
  if (typeof s.id !== 'string') {
    throw new Error(`Shape in pack "${packName}" missing "id" string`)
  }
  if (typeof s.renderPath !== 'function') {
    throw new Error(`Shape "${s.id as string}" in pack "${packName}" missing "renderPath" function`)
  }
  if (!Array.isArray(s.gestureTemplates)) {
    throw new Error(`Shape "${s.id as string}" missing "gestureTemplates" array`)
  }
  void (s as unknown as ShapeDefinition)
}
