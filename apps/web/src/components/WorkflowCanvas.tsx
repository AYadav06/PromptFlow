import { useCallback } from 'react'
import {
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  Background,
  BackgroundVariant,
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type FinalConnectionState,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { TriggerNode } from './TriggerNode'
import { ActionNode } from './ActionNode'

const nodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
}

interface WorkflowCanvasProps {
  nodes: Node[]
  edges: Edge[]
  onNodesChange: OnNodesChange
  onEdgesChange: OnEdgesChange
  onConnectEndOnCanvas: (fromNodeId: string, position: { x: number; y: number }) => void
}

function InnerCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnectEndOnCanvas,
}: WorkflowCanvasProps) {
  const { screenToFlowPosition } = useReactFlow()

  const handleConnectEnd = useCallback(
    (event: MouseEvent | TouchEvent, connectionState: FinalConnectionState) => {
      // Trigger ActionSheet when user drags handle & releases on canvas (unconnected)
      if (!connectionState.isValid && connectionState.fromNode) {
        let clientX = 0
        let clientY = 0

        if ('clientX' in event) {
          clientX = event.clientX
          clientY = event.clientY
        } else if ('touches' in event && event.touches.length > 0) {
          clientX = event.touches[0].clientX
          clientY = event.touches[0].clientY
        } else if ('changedTouches' in event && event.changedTouches.length > 0) {
          clientX = event.changedTouches[0].clientX
          clientY = event.changedTouches[0].clientY
        }

        const position = screenToFlowPosition({ x: clientX, y: clientY })
        onConnectEndOnCanvas(connectionState.fromNode.id, position)
      }
    },
    [onConnectEndOnCanvas, screenToFlowPosition],
  )

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnectEnd={handleConnectEnd}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.3, maxZoom: 1 }}
      proOptions={{ hideAttribution: true }}
      className="workflow-canvas__flow"
      defaultEdgeOptions={{
        type: 'smoothstep',
        animated: true,
        style: {
          stroke: '#444',
          strokeWidth: 2,
        },
      }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={24}
        size={1}
        color="var(--color-canvas-dot)"
      />
    </ReactFlow>
  )
}

export function WorkflowCanvas(props: WorkflowCanvasProps) {
  return (
    <div className="workflow-canvas">
      <ReactFlowProvider>
        <InnerCanvas {...props} />
      </ReactFlowProvider>
    </div>
  )
}
