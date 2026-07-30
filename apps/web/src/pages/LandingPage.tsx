import { Link } from 'react-router-dom';
import { Workflow, Bot, Webhook, Terminal, ArrowRight, Sparkles } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-foreground overflow-hidden relative">
      {/* Background Orbs */}
      <div 
        className="floating-orb bg-orange-500/20 w-[500px] h-[500px] top-[-150px] left-[-100px]" 
        style={{ animation: 'float 10s ease-in-out infinite' }} 
      />
      <div 
        className="floating-orb bg-violet-600/20 w-[600px] h-[600px] bottom-[-200px] right-[-150px]" 
        style={{ animation: 'float-delayed 12s ease-in-out infinite' }} 
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Navigation */}
        <nav className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-violet-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">PromptFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/signin" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Sign In</Link>
            <Link to="/signup" className="text-sm font-semibold bg-white/10 hover:bg-white/15 px-4 py-2 rounded-full transition-all">Get Started</Link>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="py-24 md:py-32 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold mb-8" style={{ animation: 'slide-up 0.5s ease-out' }}>
            <Sparkles className="w-3 h-3" />
            <span>PromptFlow v1.0 is now live</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl" style={{ animation: 'slide-up 0.7s ease-out' }}>
            Build AI Workflows <br/>
            <span className="gradient-text">Visually</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed" style={{ animation: 'slide-up 0.9s ease-out' }}>
            Design, automate, and execute intelligent workflows with a visual drag-and-drop canvas. Connect AI agents, webhooks, and actions — no code required.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4" style={{ animation: 'slide-up 1.1s ease-out' }}>
            <Link to="/signup" className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg shadow-orange-500/25">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/signin" className="flex items-center gap-2 bg-transparent border border-white/10 hover:border-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:bg-white/5">
              Sign In
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <Workflow className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-xl font-bold">Visual Workflow Builder</h3>
              <p className="text-muted-foreground leading-relaxed">
                Drag, drop, and connect nodes on an infinite canvas. Build complex automation pipelines in minutes.
              </p>
            </div>
            
            <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                <Bot className="w-6 h-6 text-violet-400" />
              </div>
              <h3 className="text-xl font-bold">AI Agent Integration</h3>
              <p className="text-muted-foreground leading-relaxed">
                Connect to OpenAI, Anthropic, Google, or Ollama models. Each node runs an autonomous AI agent with memory and tools.
              </p>
            </div>
            
            <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Webhook className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold">Webhook Triggers</h3>
              <p className="text-muted-foreground leading-relaxed">
                Trigger workflows via HTTP webhooks from any external service. Real-time event-driven automation.
              </p>
            </div>
            
            <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Terminal className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold">Execution Logs</h3>
              <p className="text-muted-foreground leading-relaxed">
                Monitor every step with detailed execution logs. Track inputs, outputs, timing, and errors in real-time.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 text-center">
          <h2 className="text-3xl font-bold mb-16">How It Works</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 relative">
            {/* Connecting lines for md screens */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-orange-500/50 to-violet-500/50 z-0"></div>
            
            <div className="flex flex-col items-center gap-4 relative z-10 w-full max-w-xs">
              <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center text-3xl font-black gradient-text">1</div>
              <h4 className="text-lg font-bold">Design</h4>
              <p className="text-sm text-muted-foreground">Create your workflow visually with trigger and action nodes</p>
            </div>
            
            <div className="flex flex-col items-center gap-4 relative z-10 w-full max-w-xs">
              <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center text-3xl font-black gradient-text">2</div>
              <h4 className="text-lg font-bold">Connect</h4>
              <p className="text-sm text-muted-foreground">Link AI agents, email, Telegram, and webhook integrations</p>
            </div>
            
            <div className="flex flex-col items-center gap-4 relative z-10 w-full max-w-xs">
              <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center text-3xl font-black gradient-text">3</div>
              <h4 className="text-lg font-bold">Execute</h4>
              <p className="text-sm text-muted-foreground">Run workflows manually or automatically via webhooks</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>Built with ❤️ by PromptFlow</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Twitter</Link>
            <Link to="#" className="hover:text-white transition-colors">GitHub</Link>
            <Link to="#" className="hover:text-white transition-colors">Documentation</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
