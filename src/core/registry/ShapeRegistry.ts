import type { ShapeDefinition, ShapePackManifest } from '../../types/shapes'

export class ShapeRegistry {
  private readonly defs = new Map<string, ShapeDefinition>()

  register(def: ShapeDefinition): void {
    this.defs.set(def.id, def)
  }

  registerPack(pack: ShapePackManifest): void {
    pack.shapes.forEach(def => this.register(def))
  }

  get(id: string): ShapeDefinition | undefined {
    return this.defs.get(id)
  }

  getAll(): ShapeDefinition[] {
    return Array.from(this.defs.values())
  }

  getByCategory(category: string): ShapeDefinition[] {
    return this.getAll().filter(d => d.category === category)
  }

  has(id: string): boolean {
    return this.defs.has(id)
  }

  unregisterPack(packName: string): void {
    for (const id of Array.from(this.defs.keys())) {
      if (id.startsWith(`${packName}/`)) this.defs.delete(id)
    }
  }
}

/** Global singleton. */
export const shapeRegistry = new ShapeRegistry()
