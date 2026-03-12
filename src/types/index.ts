export interface Server {
  id: string
  name: string
  ip: string
  status: 'online' | 'offline' | 'warning'
  cpu: number
  memory: number
  network: number
  location: string
}

export interface User {
  id: string
  username: string
  email: string
  password: string
  balance: number
  level: string
}

export interface RechargeRecord {
  id: string
  amount: number
  paymentMethod: string
  status: 'success' | 'pending' | 'failed'
  createdAt: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface GeneratedImage {
  id: string
  url: string
  prompt: string
  createdAt: string
}

export interface TextProcessResult {
  id: string
  originalText: string
  processedText: string
  type: 'generate' | 'summary' | 'translate' | 'correct'
  createdAt: string
}

export interface AudioProcessResult {
  id: string
  type: 'stt' | 'tts' | 'denoise'
  inputUrl: string
  outputUrl: string
  text?: string
  duration: number
}

export interface CodeGenerateResult {
  id: string
  code: string
  language: string
  description: string
  createdAt: string
}

export interface DataAnalysisResult {
  id: string
  chartType: 'line' | 'bar' | 'pie' | 'scatter'
  data: any[]
  insights: string[]
  createdAt: string
}

export interface OfficeProcessResult {
  id: string
  type: 'document' | 'meeting' | 'schedule'
  input: string
  output: string
  createdAt: string
}

export interface CreativeWork {
  id: string
  type: 'music' | 'video' | 'model'
  title: string
  url: string
  createdAt: string
}
