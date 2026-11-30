/** Kind map: old plain string → new namespaced ShapeDefinition id */
const KIND_MAP: Record<string, string> = {
  rect: 'basic/rect',
  ellipse: 'basic/ellipse',
  diamond: 'basic/diamond',
  triangle: 'basic/triangle',
  line: 'basic/line',
  ink: 'basic/ink',
  text: 'basic/text',
  container: 'basic/rect',
  actor: 'basic/actor',
  gateway: 'basic/diamond',
  process: 'flowchart/process',
  database: 'basic/cylinder',
  note: 'basic/text',
}

type LegacyElement = { kind: string; [key: string]: unknown }

/**
 * Rename old bare kind values to namespaced ShapeDefinition ids.
 * Operates on a plain document object (before or after YAML parsing).
 * Returns a new object; does not mutate input.
 */
export function renameKindsToNamespaced(
  document: Record<string, unknown>,
): Record<string, unknown> {
  const elements = document.elements
  if (!Array.isArray(elements)) return document

  return {
    ...document,
    elements: elements.map((el: unknown) => {
      if (!el || typeof el !== 'object') return el
      const element = el as LegacyElement
      const mappedKind = KIND_MAP[element.kind]
      if (!mappedKind) return element
      return { ...element, kind: mappedKind }
    }),
  }
}
