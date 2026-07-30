import * as React from 'react'
import { ChevronDown, Check, Sparkles, Cpu, Database, Wrench, Sliders } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@repo/ui/components/sheet'
import { Input } from '@repo/ui/components/input'
import { Label } from '@repo/ui/components/label'
import { Button } from '@repo/ui/components/button'
import {
  type ActionType,
  type AIConfig,
  type AIModelProvider,
  type AIMemoryType,
  actionConfig,
  defaultAIConfig,
} from './types'

export interface ActionFormData {
  title: string
  type: ActionType
  aiConfig?: AIConfig
}

interface ActionSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSaveAction?: (data: ActionFormData) => void
}

const actionTypes: {
  value: ActionType
  label: string
  description: string
  icon: React.ReactNode
}[] = Object.entries(actionConfig).map(([value, cfg]) => {
  const Icon = cfg.icon
  return {
    value: value as ActionType,
    label: cfg.label,
    description: cfg.description,
    icon: <Icon className="size-3.5" />,
  }
})

const modelOptions: Record<AIModelProvider, { label: string; models: { value: string; label: string }[] }> = {
  openai: {
    label: 'OpenAI',
    models: [
      { value: 'gpt-4o', label: 'GPT-4o (Omni High Reasoning)' },
      { value: 'gpt-4o-mini', label: 'GPT-4o Mini (Fast & Efficient)' },
    ],
  },
  anthropic: {
    label: 'Anthropic',
    models: [
      { value: 'claude-3-5-sonnet', label: 'Claude 3.5 Sonnet' },
      { value: 'claude-3-haiku', label: 'Claude 3 Haiku' },
    ],
  },
  google: {
    label: 'Google Gemini',
    models: [
      { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
      { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
    ],
  },
  ollama: {
    label: 'Ollama / Local',
    models: [
      { value: 'llama-3.1', label: 'Llama 3.1 8B / 70B' },
    ],
  },
}

export function ActionSheet({ open, onOpenChange, onSaveAction }: ActionSheetProps) {
  const [title, setTitle] = React.useState('')
  const [selectedType, setSelectedType] = React.useState<ActionType>('send-email')
  const [typeOpen, setTypeOpen] = React.useState(false)

  // AI Configuration State (n8n style)
  const [aiConfig, setAiConfig] = React.useState<AIConfig>(defaultAIConfig)

  const selected = actionTypes.find((t) => t.value === selectedType)!
  const config = actionConfig[selectedType]

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full sm:w-[480px] max-w-full sm:max-w-[480px] !p-0 !gap-0 bg-canvas border-l border-border-subtle flex flex-col h-full overflow-hidden"
      >
        {/* ── Header ── */}
        <SheetHeader className="px-4 sm:px-6 pt-6 pb-4 border-b border-border-subtle space-y-0 shrink-0">
          <div className="flex items-center gap-2.5 mb-1.5">
            <div
              className="flex items-center justify-center size-8 rounded-lg ring-1 shrink-0"
              style={{
                background: config.bgMuted,
                color: config.color,
                '--tw-ring-color': `${config.color}40`,
              } as React.CSSProperties}
            >
              <Sparkles className="size-4" />
            </div>
            <SheetTitle className="text-foreground text-base font-semibold tracking-tight truncate">
              Configure Action
            </SheetTitle>
          </div>
          <SheetDescription className="text-muted-foreground text-xs leading-relaxed">
            Configure node execution parameters, AI LLM model, chat memory, and tools.
          </SheetDescription>
        </SheetHeader>

        {/* ── Form Body ── */}
        <div className="flex-1 px-4 sm:px-6 py-6 flex flex-col gap-6 overflow-y-auto">
          {/* Title Field */}
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="action-title"
              className="text-muted-foreground text-xs font-semibold uppercase tracking-widest"
            >
              Title
            </Label>
            <Input
              id="action-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={selectedType === 'connect-ai' ? 'e.g. Customer Support AI Agent...' : 'e.g. Send notification...'}
              className="bg-surface border-border-subtle text-foreground placeholder:text-text-dim h-10 rounded-lg focus-visible:ring-accent-orange-ring focus-visible:border-accent-orange/50 transition-all text-xs"
            />
          </div>

          {/* Action Type Field */}
          <div className="flex flex-col gap-2 relative">
            <Label className="text-muted-foreground text-xs font-semibold uppercase tracking-widest">
              Action Type
            </Label>

            {/* Custom dropdown button */}
            <button
              id="action-type-button"
              type="button"
              onClick={() => setTypeOpen((v) => !v)}
              className={`w-full flex items-center justify-between gap-3 h-10 px-3 rounded-lg bg-surface border text-foreground text-xs sm:text-sm transition-all cursor-pointer outline-none ${
                typeOpen
                  ? 'border-accent-orange/50 ring-2 ring-accent-orange-ring'
                  : 'border-border-subtle hover:border-[#3a3a3a]'
              }`}
            >
              <span className="flex items-center gap-2.5 text-muted-foreground truncate">
                <span style={{ color: config.color }} className="flex shrink-0">{selected.icon}</span>
                <span className="truncate">{selected.label}</span>
              </span>
              <ChevronDown
                className={`size-4 text-text-dim transition-transform duration-200 shrink-0 ${
                  typeOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Dropdown options */}
            {typeOpen && (
              <div className="absolute z-50 top-[calc(100%+6px)] left-0 right-0 bg-[#151515] border border-border-subtle rounded-xl shadow-2xl shadow-black/60 overflow-hidden">
                {actionTypes.map((type) => {
                  const isActive = selectedType === type.value
                  const typeCfg = actionConfig[type.value]
                  return (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => {
                        setSelectedType(type.value)
                        setTypeOpen(false)
                      }}
                      className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors cursor-pointer border-0 ${
                        isActive ? 'bg-surface-raised' : 'bg-transparent hover:bg-surface-raised/50'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex items-center justify-center size-7 rounded-md ring-1 transition-colors shrink-0`}
                        style={{
                          background: isActive ? typeCfg.bgMuted : 'var(--color-surface-raised)',
                          '--tw-ring-color': isActive ? `${typeCfg.color}40` : 'var(--color-border-subtle)',
                          color: isActive ? typeCfg.color : 'var(--color-text-dim)',
                        } as React.CSSProperties}
                      >
                        {type.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-sm font-medium truncate ${
                              isActive ? 'text-foreground' : 'text-muted-foreground'
                            }`}
                          >
                            {type.label}
                          </span>
                          {isActive && <Check className="size-3.5 shrink-0" style={{ color: typeCfg.color }} />}
                        </div>
                        <span className="text-xs text-text-dim mt-0.5 block leading-snug truncate">
                          {type.description}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* ── SPECIALIZED n8n AI CONFIGURATION SECTION ── */}
          {selectedType === 'connect-ai' && (
            <div className="flex flex-col gap-5 pt-2 border-t border-border-subtle/60 animate-[fadeIn_0.3s_ease]">
              {/* Header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Cpu className="size-4 text-[#a78bfa] shrink-0" />
                  <span className="text-xs font-semibold text-[#d8b4fe] uppercase tracking-wider">
                    AI Model & Agent Parameters
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#8b5cf6]/20 text-[#a78bfa] border border-[#8b5cf6]/30 font-medium shrink-0">
                  n8n AI Engine
                </span>
              </div>

              {/* Model Provider & Selector (Responsive Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <Label className="text-text-dim text-[11px] font-semibold">Provider</Label>
                  <select
                    value={aiConfig.modelProvider}
                    onChange={(e) => {
                      const prov = e.target.value as AIModelProvider
                      const firstModel = modelOptions[prov].models[0].value
                      setAiConfig((prev) => ({ ...prev, modelProvider: prov, modelName: firstModel }))
                    }}
                    className="h-9 px-3 bg-surface border border-border-subtle rounded-lg text-xs text-foreground outline-none focus:border-[#a78bfa] w-full truncate cursor-pointer"
                  >
                    <option value="openai">OpenAI</option>
                    <option value="anthropic">Anthropic</option>
                    <option value="google">Google Gemini</option>
                    <option value="ollama">Ollama (Local)</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 min-w-0">
                  <Label className="text-text-dim text-[11px] font-semibold">Model</Label>
                  <select
                    value={aiConfig.modelName}
                    onChange={(e) => setAiConfig((prev) => ({ ...prev, modelName: e.target.value }))}
                    className="h-9 px-3 bg-surface border border-border-subtle rounded-lg text-xs text-foreground outline-none focus:border-[#a78bfa] w-full truncate cursor-pointer"
                  >
                    {modelOptions[aiConfig.modelProvider].models.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* System Prompt */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <Label className="text-text-dim text-[11px] font-semibold">System Prompt</Label>
                  <div className="flex items-center gap-1 flex-wrap">
                    {['{{$json.input}}', '{{$json.query}}'].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setAiConfig((prev) => ({
                            ...prev,
                            systemPrompt: `${prev.systemPrompt} ${tag}`,
                          }))
                        }
                        className="text-[10px] px-1.5 py-0.5 rounded bg-surface-raised border border-border-subtle text-[#a78bfa] hover:border-[#a78bfa] transition-colors cursor-pointer"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={aiConfig.systemPrompt}
                  onChange={(e) => setAiConfig((prev) => ({ ...prev, systemPrompt: e.target.value }))}
                  className="p-3 bg-surface border border-border-subtle rounded-lg text-xs text-foreground placeholder:text-text-dim outline-none focus:border-[#a78bfa] transition-colors resize-none font-mono w-full"
                  placeholder="Set agent behavior and prompt guidelines..."
                />
              </div>

              {/* Memory Config Section */}
              <div className="flex flex-col gap-3 p-3.5 rounded-xl bg-[#13111f] border border-[#2b2242]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <Database className="size-3.5 text-[#38bdf8] shrink-0" />
                    <span className="text-xs font-semibold text-foreground truncate">Chat Memory (n8n Session)</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-2">
                    <input
                      type="checkbox"
                      checked={aiConfig.memoryEnabled}
                      onChange={(e) => setAiConfig((prev) => ({ ...prev, memoryEnabled: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-8 h-4.5 bg-surface-raised peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-[#38bdf8]"></div>
                  </label>
                </div>

                {aiConfig.memoryEnabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-[#2b2242]">
                    <div className="flex flex-col gap-1 min-w-0">
                      <Label className="text-text-dim text-[10px] font-semibold">Memory Type</Label>
                      <select
                        value={aiConfig.memoryType}
                        onChange={(e) => setAiConfig((prev) => ({ ...prev, memoryType: e.target.value as AIMemoryType }))}
                        className="h-8 px-2.5 bg-surface border border-border-subtle rounded-md text-xs text-foreground outline-none focus:border-[#38bdf8] w-full truncate cursor-pointer"
                      >
                        <option value="window">Window Buffer</option>
                        <option value="summary">Summary Memory</option>
                        <option value="vector">Vector Session</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1 min-w-0">
                      <Label className="text-text-dim text-[10px] font-semibold">Window Size (K)</Label>
                      <Input
                        type="number"
                        min={1}
                        max={100}
                        value={aiConfig.memoryWindowSize}
                        onChange={(e) => setAiConfig((prev) => ({ ...prev, memoryWindowSize: parseInt(e.target.value) || 10 }))}
                        className="h-8 px-2.5 bg-surface border border-border-subtle rounded-md text-xs text-foreground outline-none w-full"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Tools Selection (n8n Tools) */}
              <div className="flex flex-col gap-2.5 p-3.5 rounded-xl bg-[#13111f] border border-[#2b2242]">
                <div className="flex items-center gap-2 mb-1">
                  <Wrench className="size-3.5 text-[#f472b6] shrink-0" />
                  <span className="text-xs font-semibold text-foreground">Agent Tools & Capabilities</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    { key: 'webSearch', label: '🌐 Web Search' },
                    { key: 'codeInterpreter', label: '💻 Code Sandbox' },
                    { key: 'calculator', label: '🧮 Calculator' },
                    { key: 'vectorStore', label: '📚 Vector Store RAG' },
                  ].map((tool) => {
                    const isChecked = aiConfig.tools[tool.key as keyof typeof aiConfig.tools]
                    return (
                      <label
                        key={tool.key}
                        className={`flex items-center gap-2 p-2 rounded-lg border transition-all cursor-pointer min-w-0 ${
                          isChecked
                            ? 'bg-[#8b5cf6]/15 border-[#8b5cf6]/40 text-foreground'
                            : 'bg-surface/50 border-border-subtle text-text-dim hover:text-foreground'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) =>
                            setAiConfig((prev) => ({
                              ...prev,
                              tools: {
                                ...prev.tools,
                                [tool.key]: e.target.checked,
                              },
                            }))
                          }
                          className="rounded border-border-subtle text-[#8b5cf6] focus:ring-0 shrink-0"
                        />
                        <span className="text-[11px] font-medium truncate">{tool.label}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              {/* Sliders: Temperature & Max Tokens */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Sliders className="size-3.5 text-text-dim shrink-0" />
                    <Label className="text-text-dim text-[11px] font-semibold">Temperature</Label>
                  </div>
                  <span className="text-xs font-mono text-[#a78bfa]">{aiConfig.temperature}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={aiConfig.temperature}
                  onChange={(e) => setAiConfig((prev) => ({ ...prev, temperature: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-surface-raised rounded-lg appearance-none cursor-pointer accent-[#a78bfa]"
                />
              </div>
            </div>
          )}

          {/* Default Info card for Email & Telegram */}
          {selectedType !== 'connect-ai' && (
            <div className="rounded-xl border border-border-subtle bg-surface px-4 py-3 flex gap-3 items-start">
              <div
                className="mt-1.5 size-1.5 rounded-full shrink-0 animate-pulse"
                style={{ background: config.color }}
              />
              <p className="text-xs text-text-dim leading-relaxed">
                {selectedType === 'send-email'
                  ? 'Configure the recipient, subject, and body. Dynamic data from previous steps can be injected.'
                  : 'Provide a bot token and chat ID. Markdown formatting is supported in messages.'}
              </p>
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="px-4 sm:px-6 pb-6 pt-4 border-t border-border-subtle flex items-center gap-3 shrink-0">
          <Button
            variant="ghost"
            className="flex-1 h-10 text-muted-foreground hover:text-foreground hover:bg-surface-raised border border-border-subtle rounded-lg text-xs"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 h-10 text-white font-semibold rounded-lg border-0 shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.45)] hover:-translate-y-px transition-all text-xs"
            style={{
              background: selectedType === 'connect-ai' ? '#8b5cf6' : config.color,
            }}
            onClick={() => {
              onSaveAction?.({
                title,
                type: selectedType,
                aiConfig: selectedType === 'connect-ai' ? aiConfig : undefined,
              })
              setTitle('')
              setSelectedType('send-email')
              onOpenChange(false)
            }}
          >
            <Sparkles className="size-3.5" />
            Add {selectedType === 'connect-ai' ? 'AI Agent' : 'Action'}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
