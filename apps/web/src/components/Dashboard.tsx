import { useState } from 'react'
import { Plus } from 'lucide-react'
import { TriggerSheet } from './TriggerSheet'

export const Dashboard = () => {
  const [triggerOpen, setTriggerOpen] = useState(false)

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-canvas font-sans">
     
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--color-canvas-dot) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* ── Top bar ── */}
      <header className="relative z-10 flex items-center justify-between h-[52px] px-5 bg-[#121212]/90 backdrop-blur-xl border-b border-border-subtle">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-[30px] h-[30px] rounded-lg bg-gradient-to-br from-accent-orange to-[#ea580c] text-white shadow-[0_0_12px_rgba(249,115,22,0.3)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-foreground/85 tracking-tight">PromptFlow</span>
        </div>

        <div className="flex items-center gap-2">
          <button className="inline-flex items-center justify-center h-[30px] px-3.5 rounded-lg text-[13px] font-medium text-muted-foreground bg-transparent border border-border-subtle hover:bg-surface-raised hover:text-foreground transition-colors cursor-pointer">
            Save
          </button>
          <button className="inline-flex items-center justify-center gap-1.5 h-[30px] px-3.5 rounded-lg text-[13px] font-medium text-white bg-gradient-to-br from-accent-orange to-[#ea580c] shadow-[0_2px_12px_rgba(249,115,22,0.25)] hover:from-accent-orange-hover hover:to-accent-orange hover:shadow-[0_4px_18px_rgba(249,115,22,0.4)] hover:-translate-y-px transition-all cursor-pointer border-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Run
          </button>
        </div>
      </header>

      {/* ── Canvas area ── */}
      <main className="relative z-[1] flex-1 flex items-center justify-center overflow-hidden">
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
      </main>

      {/* Trigger Sheet */}
      <TriggerSheet open={triggerOpen} onOpenChange={setTriggerOpen} />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
