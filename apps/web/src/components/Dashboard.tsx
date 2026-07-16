
import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Background, Controls ,BackgroundVariant, type Edge, type OnNodesChange, type OnEdgesChange, type OnConnect, type Node} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
 
const initialNodes : Node[] = [
  { id: '1', position: { x: 0, y: 0 }, data: { label: 'Node 1' } },
  { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' } },
];
const initialEdges :Edge[] = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];
 
export default function Dashboard() {
  const [nodes, setNodes] = useState<Node []>(initialNodes);
  const [edges, setEdges] = useState<Edge []>(initialEdges);
 
  const onNodesChange : OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes],
  );
  const onEdgesChange :OnEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect:OnConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );
 
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView >

        <Background  color='#ccc' variant={BackgroundVariant.Dots} />
        <Controls />
        </ReactFlow>
    </div>
  );
}