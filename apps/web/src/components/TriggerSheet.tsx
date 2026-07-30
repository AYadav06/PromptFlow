import * as React from 'react'
import { Zap, Webhook, ChevronDown, Check } from 'lucide-react'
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

type TriggerType = 'manual' | 'webhook'

export interface TriggerFormData {
  title: string
  type: TriggerType
}

interface TriggerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSaveTrigger?: (data: TriggerFormData) => void
}

const triggerTypes: {
  value: TriggerType
  label: string
  description: string
  icon: React.ReactNode
}[] = [
  {
    value: 'manual',
    label: 'Manual',
    description: 'Trigger this workflow manually on demand',
    icon: <Zap className="size-3.5" />,
  },
  {
    value: 'webhook',
    label: 'Webhook',
    description: 'Trigger via HTTP POST request to a unique URL',
    icon: <Webhook className="size-3.5" />,
  },
]

export function TriggerSheet({ open, onOpenChange, onSaveTrigger }: TriggerProps) {
  const [title, setTitle] = React.useState('')
  const [selectedType, setSelectedType] = React.useState<TriggerType>('manual')
  const [typeOpen, setTypeOpen] = React.useState(false)

  const selected = triggerTypes.find((t) => t.value === selectedType)!

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full sm:w-[420px] max-w-full sm:max-w-[420px] !p-0 !gap-0 bg-canvas border-l border-border-subtle flex flex-col h-full overflow-hidden"
      >
        {/* ── Header ── */}
        <SheetHeader className="px-4 sm:px-6 pt-6 pb-4 border-b border-border-subtle space-y-0 shrink-0">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="flex items-center justify-center size-8 rounded-lg bg-accent-orange-muted text-accent-orange ring-1 ring-accent-orange-ring shrink-0">
              <Zap className="size-4" />
            </div>
            <SheetTitle className="text-foreground text-base font-semibold tracking-tight truncate">
              Configure Trigger
            </SheetTitle>
          </div>
          <SheetDescription className="text-muted-foreground text-xs leading-relaxed">
            Set up how this workflow starts. Choose a trigger type and give it a name.
          </SheetDescription>
        </SheetHeader>

        {/* ── Form Body ── */}
        <div className="flex-1 px-4 sm:px-6 py-6 flex flex-col gap-6 overflow-y-auto">
          {/* Title Field */}
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="trigger-title"
              className="text-muted-foreground text-xs font-semibold uppercase tracking-widest"
            >
              Title
            </Label>
            <Input
              id="trigger-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Start workflow..."
              className="bg-surface border-border-subtle text-foreground placeholder:text-text-dim h-10 rounded-lg focus-visible:ring-accent-orange-ring focus-visible:border-accent-orange/50 transition-all text-xs"
            />
          </div>

          {/* Trigger Type Field */}
          <div className="flex flex-col gap-2 relative">
            <Label className="text-muted-foreground text-xs font-semibold uppercase tracking-widest">
              Trigger Type
            </Label>

            {/* Custom dropdown button */}
            <button
              id="trigger-type-button"
              type="button"
              onClick={() => setTypeOpen((v) => !v)}
              className={`w-full flex items-center justify-between gap-3 h-10 px-3 rounded-lg bg-surface border text-foreground text-xs sm:text-sm transition-all cursor-pointer outline-none ${
                typeOpen
                  ? 'border-accent-orange/50 ring-2 ring-accent-orange-ring'
                  : 'border-border-subtle hover:border-[#3a3a3a]'
              }`}
            >
              <span className="flex items-center gap-2.5 text-muted-foreground truncate">
                <span className="text-accent-orange flex shrink-0">{selected.icon}</span>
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
                {triggerTypes.map((type) => {
                  const isActive = selectedType === type.value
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
                        className={`mt-0.5 flex items-center justify-center size-7 rounded-md ring-1 transition-colors shrink-0 ${
                          isActive
                            ? 'bg-accent-orange-muted ring-accent-orange-ring text-accent-orange'
                            : 'bg-surface-raised ring-border-subtle text-text-dim'
                        }`}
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
                          {isActive && <Check className="size-3.5 text-accent-orange shrink-0" />}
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

          {/* Webhook URL preview (shown only for webhook) */}
          {selectedType === 'webhook' && (
            <div className="flex flex-col gap-2 animate-[fadeIn_0.2s_ease]">
              <Label className="text-muted-foreground text-xs font-semibold uppercase tracking-widest">
                Webhook URL
              </Label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-lg bg-[#0d0d0d] border border-border-subtle text-text-dim text-xs font-mono overflow-hidden">
                <Webhook className="size-3.5 shrink-0 text-[#3a3a3a]" />
                <span className="truncate">
                  https://promptflow.io/webhook/<span className="text-muted-foreground">xxxxxxxx-xxxx</span>
                </span>
              </div>
              <p className="text-[10px] text-text-dim leading-relaxed">
                A unique URL will be generated once the trigger is saved.
              </p>
            </div>
          )}

          {/* Info card */}
          <div className="rounded-xl border border-border-subtle bg-surface px-4 py-3 flex gap-3 items-start">
            <div className="mt-1.5 size-1.5 rounded-full bg-accent-orange shrink-0 animate-pulse" />
            <p className="text-xs text-text-dim leading-relaxed">
              {selectedType === 'manual'
                ? 'This workflow can be triggered from the PromptFlow dashboard or via the Run button in the editor.'
                : 'Send a POST request to the webhook URL to start this workflow. You can pass JSON data in the request body.'}
            </p>
          </div>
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
            className="flex-1 h-10 bg-accent-orange hover:bg-accent-orange-hover text-white font-semibold rounded-lg border-0 shadow-[0_4px_16px_rgba(249,115,22,0.3)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.45)] hover:-translate-y-px transition-all text-xs"
            onClick={() => {
              onSaveTrigger?.({ title, type: selectedType })
              setTitle('')
              setSelectedType('manual')
              onOpenChange(false)
            }}
          >
            <Zap className="size-3.5" />
            Save Trigger
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
