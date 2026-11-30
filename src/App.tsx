import { GestureDiagram } from "./embed/react-wrapper";
import { shapeRegistry } from "./core/registry/ShapeRegistry";
import { basicShapesPack } from "./shapes/basic";
import { flowchartShapesPack } from "./shapes/flowchart";

// Register built-in shape packs
shapeRegistry.registerPack(basicShapesPack);
shapeRegistry.registerPack(flowchartShapesPack);

export default function App() {
  return <GestureDiagram />;
}
