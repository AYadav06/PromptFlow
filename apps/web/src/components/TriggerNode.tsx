import { Handle, Position } from '@xyflow/react'
import type { NodeProps, Node } from '@xyflow/react'
import { Webhook } from 'lucide-react'
import type { TriggerNodeData } from './types'
import { triggerConfig } from './types'

export type { TriggerNodeData }

type TriggerNodeType = Node<TriggerNodeData, 'trigger'>

export function TriggerNode({ data }: NodeProps<TriggerNodeType>) {
  const config = triggerConfig[data.triggerType]
  const Icon = config.icon

  return (
    <div className="trigger-node">
      {/* Top accent bar */}
      <div
        className="trigger-node__accent"
        style={{
          background: `linear-gradient(90deg, ${config.color}, ${config.color}88)`,
        }}
      />

      {/* Node content */}
      <div className="trigger-node__body">
        {/* Header row: icon + type badge */}
        <div className="trigger-node__header">
          <div
            className="trigger-node__icon"
            style={{
              background: config.bgMuted,
              color: config.color,
              boxShadow: `0 0 12px ${config.color}22`,
            }}
          >
            <Icon size={16} strokeWidth={2.2} />
          </div>
          <span
            className="trigger-node__badge"
            style={{
              background: config.bgMuted,
              color: config.color,
              border: `1px solid ${config.color}33`,
            }}
          >
            {config.label}
          </span>
        </div>

        {/* Title */}
        <p className="trigger-node__title">
          {data.title || config.label}
        </p>

        {/* Webhook URL preview */}
        {data.triggerType === 'webhook' && (
          <div className="trigger-node__webhook-url">
            <Webhook size={11} strokeWidth={2} style={{ opacity: 0.4, flexShrink: 0 }} />
            <span>https://promptflow.io/webhook/xxxxxxxx</span>
          </div>
        )}

        {/* Trigger type info */}
        <div className="trigger-node__info">
          <div className="trigger-node__pulse" style={{ background: config.color }} />
          <span>{config.description}</span>
        </div>
      </div>

      {/* Source handle (right side) */}
      <Handle
        type="source"
        position={Position.Right}
        className="node-handle node-handle--right"
        style={{
          background: config.color,
          boxShadow: `0 0 8px ${config.color}55`,
        }}
      />
    </div>
  )
}
