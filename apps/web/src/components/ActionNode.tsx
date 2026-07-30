import { Handle, Position } from '@xyflow/react'
import type { NodeProps, Node } from '@xyflow/react'
import { Bot, Cpu, Database, Wrench, Globe, Code, Calculator, Layers } from 'lucide-react'
import type { ActionNodeData } from './types'
import { actionConfig, defaultAIConfig } from './types'

type ActionNodeType = Node<ActionNodeData, 'action'>

const modelLabels: Record<string, string> = {
  'gpt-4o': 'GPT-4o',
  'gpt-4o-mini': 'GPT-4o Mini',
  'claude-3-5-sonnet': 'Claude 3.5 Sonnet',
  'claude-3-haiku': 'Claude 3 Haiku',
  'gemini-1.5-pro': 'Gemini 1.5 Pro',
  'gemini-1.5-flash': 'Gemini 1.5 Flash',
  'llama-3.1': 'Llama 3.1 (Local)',
}

export function ActionNode({ data }: NodeProps<ActionNodeType>) {
  const isAINode = data.actionType === 'connect-ai'
  const config = actionConfig[data.actionType]
  const Icon = config.icon
  const ai = data.aiConfig || defaultAIConfig

  if (isAINode) {
    const activeToolsCount = Object.values(ai.tools).filter(Boolean).length

    return (
      <div className="action-node ai-agent-node">
        {/* Main Input (left side) */}
        <Handle
          type="target"
          position={Position.Left}
          className="node-handle node-handle--left"
          style={{
            background: config.color,
            boxShadow: `0 0 10px ${config.color}88`,
          }}
        />

        {/* Top purple glowing accent bar */}
        <div
          className="action-node__accent"
          style={{
            background: 'linear-gradient(90deg, #8b5cf6, #ec4899, #a855f7)',
          }}
        />

        {/* Node content */}
        <div className="action-node__body">
          {/* Header row */}
          <div className="action-node__header">
            <div
              className="action-node__icon"
              style={{
                background: 'rgba(139, 92, 246, 0.2)',
                color: '#a78bfa',
                boxShadow: '0 0 14px rgba(139, 92, 246, 0.3)',
              }}
            >
              <Bot size={16} strokeWidth={2.2} />
            </div>
            <span
              className="action-node__badge"
              style={{
                background: 'rgba(139, 92, 246, 0.15)',
                color: '#c084fc',
                border: '1px solid rgba(168, 85, 247, 0.3)',
              }}
            >
              AI Agent
            </span>
          </div>

          {/* Title */}
          <p className="action-node__title">
            {data.title || 'AI Agent'}
          </p>

          {/* n8n-style Sub-pills (Model, Memory, Tools) */}
          <div className="ai-node__pills flex flex-col gap-1.5 pt-1">
            {/* Model Pill */}
            <div className="ai-pill flex items-center justify-between text-[11px] px-2.5 py-1 rounded-md bg-[#1f1b2e] border border-[#3b2d54] text-[#d8b4fe]">
              <div className="flex items-center gap-1.5">
                <Cpu size={12} className="text-[#a78bfa]" />
                <span className="font-medium">Model:</span>
              </div>
              <span className="font-semibold text-white">
                {modelLabels[ai.modelName] || ai.modelName}
              </span>
            </div>

            {/* Memory Pill */}
            <div className="ai-pill flex items-center justify-between text-[11px] px-2.5 py-1 rounded-md bg-[#1f1b2e] border border-[#3b2d54] text-[#d8b4fe]">
              <div className="flex items-center gap-1.5">
                <Database size={12} className="text-[#38bdf8]" />
                <span className="font-medium">Memory:</span>
              </div>
              <span className="font-semibold text-white">
                {ai.memoryEnabled
                  ? `${ai.memoryType === 'window' ? 'Window Buffer' : ai.memoryType === 'summary' ? 'Summary' : 'Vector'} (K=${ai.memoryWindowSize})`
                  : 'Disabled'}
              </span>
            </div>

            {/* Tools Pill */}
            <div className="ai-pill flex items-center justify-between text-[11px] px-2.5 py-1 rounded-md bg-[#1f1b2e] border border-[#3b2d54] text-[#d8b4fe]">
              <div className="flex items-center gap-1.5">
                <Wrench size={12} className="text-[#f472b6]" />
                <span className="font-medium">Tools:</span>
              </div>
              <div className="flex items-center gap-1">
                {ai.tools.webSearch && <span title="Web Search"><Globe size={11} className="text-[#60a5fa]" /></span>}
                {ai.tools.codeInterpreter && <span title="Code Exec"><Code size={11} className="text-[#4ade80]" /></span>}
                {ai.tools.calculator && <span title="Calculator"><Calculator size={11} className="text-[#facc15]" /></span>}
                {ai.tools.vectorStore && <span title="Vector Store"><Layers size={11} className="text-[#c084fc]" /></span>}
                <span className="font-semibold text-white ml-0.5">
                  ({activeToolsCount})
                </span>
              </div>
            </div>
          </div>

          {/* Info line */}
          <div className="action-node__info pt-0.5">
            <div className="action-node__pulse" style={{ background: '#a78bfa' }} />
            <span>Autonomous agent with memory & tool calling</span>
          </div>
        </div>

        {/* Main Output (right side) */}
        <Handle
          type="source"
          position={Position.Right}
          className="node-handle node-handle--right"
          style={{
            background: '#a78bfa',
            boxShadow: '0 0 10px rgba(167, 139, 250, 0.6)',
          }}
        />
      </div>
    )
  }

  // Standard Action Node (Send Email, Send Telegram)
  return (
    <div className="action-node">
      {/* Target handle (left side) */}
      <Handle
        type="target"
        position={Position.Left}
        className="node-handle node-handle--left"
        style={{
          background: config.color,
          boxShadow: `0 0 8px ${config.color}55`,
        }}
      />

      {/* Top accent bar */}
      <div
        className="action-node__accent"
        style={{
          background: `linear-gradient(90deg, ${config.color}, ${config.color}88)`,
        }}
      />

      {/* Node content */}
      <div className="action-node__body">
        {/* Header row */}
        <div className="action-node__header">
          <div
            className="action-node__icon"
            style={{
              background: config.bgMuted,
              color: config.color,
              boxShadow: `0 0 12px ${config.color}22`,
            }}
          >
            <Icon size={16} strokeWidth={2.2} />
          </div>
          <span
            className="action-node__badge"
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
        <p className="action-node__title">
          {data.title || config.label}
        </p>

        {/* Info line */}
        <div className="action-node__info">
          <div className="action-node__pulse" style={{ background: config.color }} />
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
