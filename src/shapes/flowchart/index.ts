import type { ShapePackManifest } from '../../types/shapes'

export const flowchartShapesPack: ShapePackManifest = {
  name: 'flowchart',
  version: '1.0.0',
  license: 'Apache-2.0',
  author: 'gesture-diagram',
  shapes: [
    {
      id: 'flowchart/process',
      displayName: 'Process',
      category: 'Flowchart',
      renderPath: (w, h) => ({ svgPath: `M0 0 H${w} V${h} H0 Z`, fill: true }),
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#eff6ff', stroke: '#3b82f6', strokeWidth: 2 },
      gestureTemplates: [[[0,0],[1,0],[1,1],[0,1],[0,0]]],
      textArea: { x: 0.05, y: 0.05, w: 0.9, h: 0.9 },
    },
    {
      id: 'flowchart/decision',
      displayName: 'Decision',
      category: 'Flowchart',
      renderPath: (w, h) => ({
        svgPath: `M${w/2} 0 L${w} ${h/2} L${w/2} ${h} L0 ${h/2} Z`,
        fill: true,
      }),
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#fef9c3', stroke: '#ca8a04', strokeWidth: 2 },
      gestureTemplates: [[[0.5,0],[1,0.5],[0.5,1],[0,0.5],[0.5,0]]],
      textArea: { x: 0.2, y: 0.2, w: 0.6, h: 0.6 },
    },
    {
      id: 'flowchart/terminator',
      displayName: 'Terminator',
      category: 'Flowchart',
      renderPath: (w, h) => {
        const r = h / 2
        return {
          svgPath: `M${r} 0 H${w-r} A${r} ${r} 0 0 1 ${w-r} ${h} H${r} A${r} ${r} 0 0 1 ${r} 0 Z`,
          fill: true,
        }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#d1fae5', stroke: '#059669', strokeWidth: 2 },
      gestureTemplates: [[[0.5,0],[1,0.5],[0.5,1],[0,0.5],[0.5,0]]],
      textArea: { x: 0.15, y: 0.1, w: 0.7, h: 0.8 },
    },
    {
      id: 'flowchart/data',
      displayName: 'Data (I/O)',
      category: 'Flowchart',
      renderPath: (w, h) => {
        const offset = w * 0.15
        return {
          svgPath: `M${offset} 0 H${w} L${w-offset} ${h} H0 Z`,
          fill: true,
        }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#faf5ff', stroke: '#7c3aed', strokeWidth: 2 },
      gestureTemplates: [[[0.15,0],[1,0],[0.85,1],[0,1],[0.15,0]]],
      textArea: { x: 0.1, y: 0.1, w: 0.8, h: 0.8 },
    },
    {
      id: 'flowchart/document',
      displayName: 'Document',
      category: 'Flowchart',
      renderPath: (w, h) => {
        const waveCy = h * 0.85
        return {
          svgPath: `M0 0 H${w} V${waveCy} Q${w*0.75} ${h*1.05} ${w/2} ${waveCy} Q${w*0.25} ${h*0.65} 0 ${waveCy} Z`,
          fill: true,
        }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.4 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.4 },
      ],
      defaultStyle: { fill: '#fef3c7', stroke: '#d97706', strokeWidth: 2 },
      gestureTemplates: [[[0,0],[1,0],[1,0.85],[0.5,1],[0,0.85],[0,0]]],
      textArea: { x: 0.05, y: 0.05, w: 0.9, h: 0.75 },
    },
  ],
}
