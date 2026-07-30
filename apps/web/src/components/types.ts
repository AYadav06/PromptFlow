import type { LucideIcon } from 'lucide-react'
import { Zap, Webhook, Mail, Send, Bot } from 'lucide-react'

/* ─── Trigger Types ─── */
export type TriggerType = 'manual' | 'webhook'

export type TriggerNodeData = {
  title: string
  triggerType: TriggerType
}

/* ─── AI Config (n8n Agent style) ─── */
export type AIModelProvider = 'openai' | 'anthropic' | 'google' | 'ollama'

export type AIMemoryType = 'window' | 'summary' | 'vector'

export interface AIToolsConfig {
  webSearch: boolean
  codeInterpreter: boolean
  calculator: boolean
  vectorStore: boolean
}

export interface AIConfig {
  modelProvider: AIModelProvider
  modelName: string
  systemPrompt: string
  memoryEnabled: boolean
  memoryType: AIMemoryType
  memoryWindowSize: number
  sessionKey: string
  temperature: number
  maxTokens: number
  tools: AIToolsConfig
}

export const defaultAIConfig: AIConfig = {
  modelProvider: 'openai',
  modelName: 'gpt-4o',
  systemPrompt: 'You are a helpful AI assistant. Analyze the incoming data and provide a concise, structured response.',
  memoryEnabled: true,
  memoryType: 'window',
  memoryWindowSize: 10,
  sessionKey: '{{$json.sessionId}}',
  temperature: 0.7,
  maxTokens: 2048,
  tools: {
    webSearch: true,
    codeInterpreter: false,
    calculator: true,
    vectorStore: false,
  },
}

/* ─── Action Types ─── */
export type ActionType = 'send-email' | 'send-telegram' | 'connect-ai'

export type ActionNodeData = {
  title: string
  actionType: ActionType
  aiConfig?: AIConfig
}

/* ─── Config registries ─── */
export interface NodeTypeConfig {
  label: string
  icon: LucideIcon
  color: string
  bgMuted: string
  description: string
}

export const triggerConfig: Record<TriggerType, NodeTypeConfig> = {
  manual: {
    label: 'Manual Trigger',
    icon: Zap,
    color: '#f97316',
    bgMuted: 'rgba(249, 115, 22, 0.12)',
    description: 'Runs on demand from the dashboard',
  },
  webhook: {
    label: 'Webhook Trigger',
    icon: Webhook,
    color: '#a78bfa',
    bgMuted: 'rgba(167, 139, 250, 0.12)',
    description: 'Runs on HTTP POST request',
  },
}

export const actionConfig: Record<ActionType, NodeTypeConfig> = {
  'send-email': {
    label: 'Send Email',
    icon: Mail,
    color: '#3b82f6',
    bgMuted: 'rgba(59, 130, 246, 0.12)',
    description: 'Send an email to a recipient',
  },
  'send-telegram': {
    label: 'Send Telegram',
    icon: Send,
    color: '#38bdf8',
    bgMuted: 'rgba(56, 189, 248, 0.12)',
    description: 'Send a Telegram message via bot',
  },
  'connect-ai': {
    label: 'AI Agent (LLM)',
    icon: Bot,
    color: '#a78bfa',
    bgMuted: 'rgba(167, 139, 250, 0.14)',
    description: 'Autonomous AI Agent with Chat Memory & Tools',
  },
}

/* ─── Layout constants ─── */
export const NODE_HORIZONTAL_GAP = 380
