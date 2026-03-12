import React, { useState } from 'react'
import { FileText, Sparkles, Copy, Download } from 'lucide-react'
import { mockTextProcessResults } from '../data/mockData'

const AITextPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generate' | 'summary' | 'translate' | 'correct'>('generate')
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const tabs = [
    { id: 'generate', label: '文本生成' },
    { id: 'summary', label: '文章摘要' },
    { id: 'translate', label: '多语言翻译' },
    { id: 'correct', label: '语法纠错' }
  ]

  const handleProcess = () => {
    if (!inputText.trim()) return
    setIsProcessing(true)
    setTimeout(() => {
      setOutputText('这是一个模拟的处理结果。在真实应用中，这里会显示AI处理后的文本内容。')
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <FileText className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI文本处理</h1>
          <p className="text-gray-500 mt-1">智能文本生成、摘要、翻译和纠错</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex space-x-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">输入文本</h3>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="请输入要处理的文本..."
            rows={10}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
          />
          <button
            onClick={handleProcess}
            disabled={!inputText.trim() || isProcessing}
            className="w-full mt-4 bg-gradient-to-r from-primary-500 to-primary-700 text-white py-3 px-6 rounded-xl font-bold hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            {isProcessing ? '处理中...' : '开始处理'}
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">处理结果</h3>
            {outputText && (
              <div className="flex space-x-2">
                <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          <div className="min-h-[280px] px-4 py-3 bg-gray-50 rounded-xl">
            {outputText ? (
              <p className="text-gray-700 whitespace-pre-wrap">{outputText}</p>
            ) : (
              <p className="text-gray-400 text-center py-12">处理结果将显示在这里</p>
            )}
          </div>
        </div>
      </div>

      {mockTextProcessResults.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-primary-600" />
            历史记录
          </h2>
          <div className="space-y-3">
            {mockTextProcessResults.map((result) => (
              <div key={result.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-primary-600">
                    {result.type === 'generate' ? '文本生成' :
                     result.type === 'summary' ? '文章摘要' :
                     result.type === 'translate' ? '翻译' : '语法纠错'}
                  </span>
                  <span className="text-xs text-gray-400">{result.createdAt}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{result.originalText}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AITextPage
