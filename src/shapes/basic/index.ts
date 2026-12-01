import type { ShapePackManifest } from '../../types/shapes'

export const basicShapesPack: ShapePackManifest = {
  name: 'basic',
  version: '1.0.0',
  license: 'Apache-2.0',
  author: 'gesture-diagram',
  shapes: [
    {
      id: 'basic/rect',
      displayName: 'Rectangle',
      category: 'Basic Shapes',
      renderPath: (w, h) => ({ svgPath: `M0 0 H${w} V${h} H0 Z`, fill: true }),
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#eef2ff', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [
        [[0,0],[1,0],[1,1],[0,1],[0,0]],
        [[0.1,0.1],[0.9,0.1],[0.9,0.9],[0.1,0.9],[0.1,0.1]],
      ],
      textArea: { x: 0.05, y: 0.05, w: 0.9, h: 0.9 },
    },
    {
      id: 'basic/rounded-rect',
      displayName: 'Rounded Rectangle',
      category: 'Basic Shapes',
      renderPath: (w, h) => {
        const r = Math.min(12, w * 0.15, h * 0.2)
        return { svgPath: `M${r} 0 H${w-r} Q${w} 0 ${w} ${r} V${h-r} Q${w} ${h} ${w-r} ${h} H${r} Q0 ${h} 0 ${h-r} V${r} Q0 0 ${r} 0 Z`, fill: true }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#eef2ff', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [[[0,0],[1,0],[1,1],[0,1],[0,0]]],
      textArea: { x: 0.1, y: 0.1, w: 0.8, h: 0.8 },
    },
    {
      id: 'basic/ellipse',
      displayName: 'Ellipse',
      category: 'Basic Shapes',
      renderPath: (w, h) => {
        const rx = w / 2, ry = h / 2
        return { svgPath: `M${rx} 0 A${rx} ${ry} 0 1 1 ${rx - 0.001} 0 Z`, fill: true }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#edf7f2', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [[[0.5,0],[1,0.5],[0.5,1],[0,0.5],[0.5,0]]],
      textArea: { x: 0.15, y: 0.15, w: 0.7, h: 0.7 },
    },
    {
      id: 'basic/diamond',
      displayName: 'Diamond',
      category: 'Basic Shapes',
      renderPath: (w, h) => ({
        svgPath: `M${w/2} 0 L${w} ${h/2} L${w/2} ${h} L0 ${h/2} Z`,
        fill: true,
      }),
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#ecfdf5', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [
        [[0.5,0],[1,0.5],[0.5,1],[0,0.5],[0.5,0]],
      ],
      textArea: { x: 0.2, y: 0.2, w: 0.6, h: 0.6 },
    },
    {
      id: 'basic/triangle',
      displayName: 'Triangle',
      category: 'Basic Shapes',
      renderPath: (w, h) => ({
        svgPath: `M${w/2} 0 L${w} ${h} L0 ${h} Z`,
        fill: true,
      }),
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 0.75, y: 0.75 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0.25, y: 0.75 },
      ],
      defaultStyle: { fill: '#fffbeb', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [[[0.5,0],[1,1],[0,1],[0.5,0]]],
      textArea: { x: 0.2, y: 0.4, w: 0.6, h: 0.5 },
    },
    {
      id: 'basic/cylinder',
      displayName: 'Cylinder',
      category: 'Basic Shapes',
      renderPath: (w, h) => {
        const ry = Math.min(h * 0.2, 16)
        return {
          svgPath: `M0 ${ry} Q0 0 ${w/2} 0 Q${w} 0 ${w} ${ry} L${w} ${h-ry} Q${w} ${h} ${w/2} ${h} Q0 ${h} 0 ${h-ry} Z`,
          fill: true,
        }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#f0fdf4', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [[[0.5,0],[1,0.2],[1,0.8],[0.5,1],[0,0.8],[0,0.2],[0.5,0]]],
      textArea: { x: 0.1, y: 0.25, w: 0.8, h: 0.5 },
    },
    {
      id: 'basic/actor',
      displayName: 'Actor',
      category: 'Basic Shapes',
      renderPath: (w, h) => {
        const cx = w / 2
        const headR = Math.min(w * 0.2, h * 0.2)
        const bodyTop = headR * 2
        const bodyMid = h * 0.55
        return {
          svgPath: [
            `M${cx} 0 A${headR} ${headR} 0 1 1 ${cx - 0.001} 0 Z`,
            `M${cx} ${bodyTop} L${cx} ${bodyMid}`,
            `M0 ${h * 0.4} L${w} ${h * 0.4}`,
            `M${cx} ${bodyMid} L0 ${h}`,
            `M${cx} ${bodyMid} L${w} ${h}`,
          ].join(' '),
          fill: false,
        }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#eaf1ff', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [[[0.5,0],[0.5,0.3],[0.5,0.3],[0.5,1]]],
      textArea: null,
    },
    {
      id: 'basic/hexagon',
      displayName: 'Hexagon',
      category: 'Basic Shapes',
      renderPath: (w, h) => {
        const qw = w * 0.25
        return {
          svgPath: `M${qw} 0 H${w-qw} L${w} ${h/2} L${w-qw} ${h} H${qw} L0 ${h/2} Z`,
          fill: true,
        }
      },
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0 }, { id: 'right', x: 1, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 1 }, { id: 'left', x: 0, y: 0.5 },
      ],
      defaultStyle: { fill: '#f5f3ff', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [[[0.25,0],[0.75,0],[1,0.5],[0.75,1],[0.25,1],[0,0.5],[0.25,0]]],
      textArea: { x: 0.1, y: 0.2, w: 0.8, h: 0.6 },
    },
    {
      id: 'basic/cloud',
      displayName: 'Cloud',
      category: 'Basic Shapes',
      renderPath: (w, h) => ({
        svgPath: `M${w*0.25} ${h*0.7} Q${w*0.05} ${h*0.7} ${w*0.05} ${h*0.5} Q${w*0.05} ${h*0.3} ${w*0.2} ${h*0.3} Q${w*0.2} ${h*0.1} ${w*0.4} ${h*0.1} Q${w*0.5} ${h*0.0} ${w*0.6} ${h*0.1} Q${w*0.75} ${h*0.05} ${w*0.85} ${h*0.2} Q${w} ${h*0.2} ${w} ${h*0.4} Q${w*1.0} ${h*0.6} ${w*0.85} ${h*0.7} Z`,
        fill: true,
      }),
      defaultPorts: [
        { id: 'top', x: 0.5, y: 0.1 }, { id: 'right', x: 0.95, y: 0.5 },
        { id: 'bottom', x: 0.5, y: 0.95 }, { id: 'left', x: 0.05, y: 0.5 },
      ],
      defaultStyle: { fill: '#f0f9ff', stroke: '#2f3849', strokeWidth: 2 },
      gestureTemplates: [[[0.5,0],[1,0.3],[1,0.7],[0.5,1],[0,0.7],[0,0.3],[0.5,0]]],
      textArea: { x: 0.1, y: 0.2, w: 0.8, h: 0.6 },
    },
    {
      id: 'basic/text',
      displayName: 'Text',
      category: 'Basic Shapes',
      renderPath: (w, h) => ({ svgPath: `M0 0 H${w} V${h} H0 Z`, fill: false }),
      defaultPorts: [],
      defaultStyle: { fill: 'transparent', stroke: 'transparent', strokeWidth: 0 },
      gestureTemplates: [[[0,0.5],[1,0.5]]],
      textArea: { x: 0, y: 0, w: 1, h: 1 },
    },
  ],
}
