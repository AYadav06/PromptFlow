import { useState, useCallback, useMemo } from 'react'
import { Plus, Play, Save, CheckCircle2, XCircle, Clock, Terminal, X } from 'lucide-react'
import {
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from '@xyflow/react'
import { TriggerSheet, type TriggerFormData } from './TriggerSheet'
import { ActionSheet, type ActionFormData } from './ActionSheet'
import { WorkflowCanvas } from './WorkflowCanvas'
import {
  type TriggerNodeData,
  type ActionNodeData,
  NODE_HORIZONTAL_GAP,
} from './types'
import { saveWorkflow, executeWorkflow, type ExecutionResponse } from '../api'

export const Dashboard = () => {
  const [workflowId, setWorkflowId] = useState<string | null>(null)
  const [workflowTitle, setWorkflowTitle] = useState<string>('My AI Workflow')
  const [triggerOpen, setTriggerOpen] = useState(false)
  const [actionOpen, setActionOpen] = useState(false)
  const [connectFromNodeId, setConnectFromNodeId] = useState<string | null>(null)
  const [dropPosition, setDropPosition] = useState<{ x: number; y: number } | null>(null)

  const [isSaving, setIsSaving] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [executionResult, setExecutionResult] = useState<ExecutionResponse['execution'] | null>(null)
  const [showLogsModal, setShowLogsModal] = useState(false)

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])

  const hasTrigger = useMemo(
    () => nodes.some((n) => n.type === 'trigger'),
    [nodes],
  )

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 4000)
  }

  /* ── Drag handle & drop on canvas: open ActionSheet ── */
  const handleConnectEndOnCanvas = useCallback(
    (fromNodeId: string, position: { x: number; y: number }) => {
      setConnectFromNodeId(fromNodeId)
      setDropPosition(position)
      setActionOpen(true)
    },
    [],
  )

  /* ── Helper: build edge ── */
  const buildEdge = useCallback(
    (sourceId: string, targetId: string): Edge => ({
      id: `e-${sourceId}-${targetId}`,
      source: sourceId,
      target: targetId,
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#444', strokeWidth: 2 },
    }),
    [],
  )

  /* ── Save trigger ── */
  const handleSaveTrigger = useCallback(
    (data: TriggerFormData) => {
      const triggerId = `trigger-${Date.now()}`
      const triggerNode: Node<TriggerNodeData> = {
        id: triggerId,
        type: 'trigger',
        position: { x: 0, y: 0 },
        data: { title: data.title || 'Trigger Node', triggerType: data.type },
      }
      setNodes([triggerNode])
      setEdges([])
    },
    [setNodes, setEdges],
  )

  /* ── Save action ── */
  const handleSaveAction = useCallback(
    (data: ActionFormData) => {
      if (!connectFromNodeId) return

      setNodes((prevNodes) => {
        const sourceNode = prevNodes.find((n) => n.id === connectFromNodeId)
        if (!sourceNode) return prevNodes

        const actionId = `action-${Date.now()}`

        const xPos =
          dropPosition && dropPosition.x > sourceNode.position.x
            ? dropPosition.x
            : sourceNode.position.x + NODE_HORIZONTAL_GAP
        const yPos = dropPosition ? dropPosition.y - 40 : sourceNode.position.y

        const actionNode: Node<ActionNodeData> = {
          id: actionId,
          type: 'action',
          position: { x: xPos, y: yPos },
          data: { title: data.title || 'Action Node', actionType: data.type, aiConfig: data.aiConfig },
        }

        setEdges((prevEdges) => [
          ...prevEdges,
          buildEdge(connectFromNodeId, actionId),
        ])

        return [...prevNodes, actionNode]
      })

      setConnectFromNodeId(null)
      setDropPosition(null)
    },
    [connectFromNodeId, dropPosition, buildEdge, setEdges, setNodes],
  )

  /* ── Handle Workflow Save ── */
  const handleSaveWorkflow = async () => {
    if (nodes.length === 0) {
      showToast('⚠️ Cannot save empty workflow. Add a trigger first.')
      return
    }

    try {
      setIsSaving(true)
      const res = await saveWorkflow({
        id: workflowId || undefined,
        title: workflowTitle,
        nodes,
        edges,
      })

      if (res.success && res.workflow) {
        setWorkflowId(res.workflow._id)
        showToast('✅ Workflow saved successfully to database!')
      }
    } catch (err: any) {
      showToast(`❌ Save error: ${err.message}`)
    } finally {
      setIsSaving(false)
    }
  }

  /* ── Handle Workflow Execution ── */
  const handleRunWorkflow = async () => {
    if (nodes.length === 0) {
      showToast('⚠️ Add nodes to canvas before running!')
      return
    }

    try {
      setIsRunning(true)
      const res = await executeWorkflow({
        id: workflowId || undefined,
        nodes,
        edges,
        payload: { source: 'dashboard_manual_trigger', timestamp: new Date().toISOString() },
      })

      if (res.success && res.execution) {
        setExecutionResult(res.execution)
        setShowLogsModal(true)
        showToast('⚡ Workflow executed successfully!')
      } else {
        showToast(`❌ Execution failed: ${res.message || 'Unknown error'}`)
      }
    } catch (err: any) {
      showToast(`❌ Execution error: ${err.message}`)
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-canvas font-sans">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#1e1e24] border border-[#333] text-foreground text-xs font-medium shadow-2xl animate-[fadeIn_0.2s_ease] flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Dot background – only when canvas is empty */}
      {!hasTrigger && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, var(--color-canvas-dot) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      )}

      {/* ── Top bar ── */}
      <header className="relative z-10 flex items-center justify-between h-[52px] px-5 bg-[#121212]/90 backdrop-blur-xl border-b border-border-subtle">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-[30px] h-[30px] rounded-lg bg-gradient-to-br from-accent-orange to-[#ea580c] text-white shadow-[0_0_12px_rgba(249,115,22,0.3)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <input
            type="text"
            value={workflowTitle}
            onChange={(e) => setWorkflowTitle(e.target.value)}
            className="text-sm font-semibold text-foreground/90 bg-transparent border-0 outline-none hover:bg-surface-raised/40 focus:bg-surface-raised px-2 py-0.5 rounded transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          {executionResult && (
            <button
              onClick={() => setShowLogsModal(true)}
              className="inline-flex items-center justify-center gap-1.5 h-[30px] px-3 rounded-lg text-xs font-medium text-[#a78bfa] bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 hover:bg-[#8b5cf6]/20 transition-colors cursor-pointer"
            >
              <Terminal className="size-3.5" />
              View Logs
            </button>
          )}

          <button
            onClick={handleSaveWorkflow}
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-1.5 h-[30px] px-3.5 rounded-lg text-[13px] font-medium text-muted-foreground bg-transparent border border-border-subtle hover:bg-surface-raised hover:text-foreground transition-colors cursor-pointer disabled:opacity-50"
          >
            <Save className="size-3.5" />
            {isSaving ? 'Saving...' : 'Save'}
          </button>

          <button
            onClick={handleRunWorkflow}
            disabled={isRunning}
            className="inline-flex items-center justify-center gap-1.5 h-[30px] px-3.5 rounded-lg text-[13px] font-medium text-white bg-gradient-to-br from-accent-orange to-[#ea580c] shadow-[0_2px_12px_rgba(249,115,22,0.25)] hover:from-accent-orange-hover hover:to-accent-orange hover:shadow-[0_4px_18px_rgba(249,115,22,0.4)] hover:-translate-y-px transition-all cursor-pointer border-0 disabled:opacity-50"
          >
            <Play className="size-3 fill-current" />
            {isRunning ? 'Running...' : 'Run'}
          </button>
        </div>
      </header>

      {/* ── Canvas area ── */}
      <main className="relative z-[1] flex-1 flex items-center justify-center overflow-hidden">
        {hasTrigger ? (
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnectEndOnCanvas={handleConnectEndOnCanvas}
          />
        ) : (
          <div className="flex flex-col items-center gap-3.5 animate-[fadeIn_0.4s_ease]">
            <button
              id="add-first-step-btn"
              className="group w-20 h-20 rounded-[14px] border-2 border-dashed border-text-dim/60 bg-transparent flex items-center justify-center cursor-pointer transition-all duration-200 hover:border-accent-orange hover:bg-accent-orange-muted hover:shadow-[0_0_0_4px_rgba(249,115,22,0.08),0_0_24px_rgba(249,115,22,0.12)] hover:scale-[1.04] outline-none"
              onClick={() => setTriggerOpen(true)}
              aria-label="Add first step"
            >
              <Plus
                className="w-[26px] h-[26px] text-text-dim transition-all duration-200 group-hover:text-accent-orange group-hover:rotate-90"
                strokeWidth={2}
              />
            </button>
            <span className="text-[13px] font-medium text-text-dim transition-colors group-hover:text-muted-foreground">
              Add first step...
            </span>
          </div>
        )}
      </main>

      {/* ── Execution Log Drawer / Modal ── */}
      {showLogsModal && executionResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease]">
          <div className="w-full max-w-2xl max-h-[85vh] bg-[#141416] border border-border-subtle rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between bg-[#19191c]">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center size-8 rounded-lg bg-[#8b5cf6]/20 text-[#a78bfa]">
                  <Terminal className="size-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Workflow Execution Logs</h3>
                  <p className="text-xs text-text-dim">ID: {executionResult.workflowId || 'Manual Run'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    executionResult.status === 'success'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {executionResult.status === 'success' ? (
                    <CheckCircle2 className="size-3.5" />
                  ) : (
                    <XCircle className="size-3.5" />
                  )}
                  {executionResult.status.toUpperCase()}
                </span>
                <button
                  onClick={() => setShowLogsModal(false)}
                  className="p-1 rounded-md text-text-dim hover:text-foreground hover:bg-surface-raised transition-colors cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {/* Modal Body - Execution Steps */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4">
              {executionResult.nodeExecutions.map((log, idx) => (
                <div
                  key={log.nodeId || idx}
                  className="rounded-xl border border-border-subtle bg-surface/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center size-6 rounded-md bg-[#252528] text-xs font-mono text-muted-foreground font-semibold">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        {log.nodeTitle || log.nodeId}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-raised text-text-dim border border-border-subtle">
                        {log.nodeType}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-text-dim">
                      <Clock className="size-3" />
                      <span>{log.durationMs || 0}ms</span>
                    </div>
                  </div>

                  {/* Output Preview */}
                  {log.output && (
                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                        Step Output:
                      </div>
                      <pre className="p-3 rounded-lg bg-[#0d0d0f] border border-border-subtle/80 text-[11px] font-mono text-emerald-300/90 overflow-x-auto max-h-48">
                        {JSON.stringify(log.output, null, 2)}
                      </pre>
                    </div>
                  )}

                  {log.error && (
                    <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
                      <strong>Error:</strong> {log.error}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 border-t border-border-subtle bg-[#19191c] flex items-center justify-between text-xs text-text-dim">
              <span>Started: {new Date(executionResult.startedAt).toLocaleTimeString()}</span>
              <button
                onClick={() => setShowLogsModal(false)}
                className="px-4 py-1.5 rounded-lg bg-surface-raised text-foreground hover:bg-[#2e2e34] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sheets */}
      <TriggerSheet
        open={triggerOpen}
        onOpenChange={setTriggerOpen}
        onSaveTrigger={handleSaveTrigger}
      />
      <ActionSheet
        open={actionOpen}
        onOpenChange={(open) => {
          setActionOpen(open)
          if (!open) {
            setConnectFromNodeId(null)
            setDropPosition(null)
          }
        }}
        onSaveAction={handleSaveAction}
      />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
