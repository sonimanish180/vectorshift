// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import { usePipelineFlow } from './hooks/usePipelineFlow';

import 'reactflow/dist/style.css';

export const PipelineUI = ({ theme }) => {
  const {
    reactFlowWrapper,
    setReactFlowInstance,
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDrop,
    onDragOver,
    nodeTypes,
    proOptions,
    gridSize,
  } = usePipelineFlow();

  const dotColor = theme === 'dark' ? '#26314c' : '#c7cbd8';

  return (
    <div ref={reactFlowWrapper} className="absolute inset-0 h-full w-full bg-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
      >
        <Background color={dotColor} gap={gridSize} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};
