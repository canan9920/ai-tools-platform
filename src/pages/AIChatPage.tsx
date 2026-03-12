import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles } from 'lucide-react'
import { mockChatMessages } from '../data/mockData'

const AIChatPage: React.FC = () => {
  const [messages, setMessages] = useState(mockChatMessages)
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: String(messages.length + 1),
      role: 'user' as const,
      content: inputMessage,
      timestamp: new Date().toLocaleString('zh-CN')
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    setTimeout(() => {
      const responses = [
        `这是一个模拟的AI回复。在真实应用中，这里会连接到实际的AI API来生成智能回复。您的提问是："${inputMessage}"`,
        `我很理解您的问题"${inputMessage}"。让我为您详细解答一下...`,
        `关于"${inputMessage}"这个问题，我认为可以从以下几个角度来分析...`,
        `这是一个很好的问题！对于"${inputMessage}"，我的建议是...`
      ]
      const aiResponse = {
        id: String(messages.length + 2),
        role: 'assistant' as const,
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleString('zh-CN')
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="h-[calc(100vh-140px)] flex gap-6">
      <div className="w-80 bg-white rounded-xl shadow-sm flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-primary-600" />
            对话历史
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 cursor-pointer transition-colors">
              <p className="text-sm font-medium text-gray-900">当前对话</p>
              <p className="text-xs text-gray-500 mt-1 truncate">{messages[0].content}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex items-start space-x-4 animate-fade-in ${
                message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg transform hover:scale-110 transition-transform duration-300 ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-primary-500 to-primary-700'
                  : 'bg-gradient-to-br from-purple-500 to-purple-700'
              }`}>
                {message.role === 'user' ? (
                  <User className="w-6 h-6 text-white" />
                ) : (
                  <Bot className="w-6 h-6 text-white" />
                )}
              </div>
              <div className={`max-w-2xl ${
                message.role === 'user' ? 'text-right' : ''
              }`}>
                <div className={`inline-block px-4 py-3 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-primary-500 to-primary-700 text-white'
                    : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 border border-gray-200'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                </div>
                <p className={`text-xs text-gray-400 mt-2 ${
                  message.role === 'user' ? 'mr-2' : 'ml-2'
                }`}>{message.timestamp}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center flex-shrink-0">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center space-x-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="输入您的问题..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-xl flex items-center justify-center hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIChatPage
