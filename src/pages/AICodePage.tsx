import React, { useState } from 'react'
import { Code, Sparkles, Copy, Download } from 'lucide-react'
import { mockCodeGenerateResults } from '../data/mockData'

const AICodePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generate' | 'review' | 'document'>('generate')
  const [prompt, setPrompt] = useState('')
  const [generatedCode, setGeneratedCode] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const tabs = [
    { id: 'generate', label: '代码生成' },
    { id: 'review', label: '代码审查' },
    { id: 'document', label: '文档生成' }
  ]

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setGeneratedCode(`function ${activeTab === 'generate' ? 'example' : 'review'}() {
  // AI生成的示例代码
  console.log('Hello from AI Code Assistant!')
}`)
      setIsGenerating(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <Code className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI代码辅助</h1>
          <p className="text-gray-500 mt-1">智能代码生成、审查和文档生成</p>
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
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {activeTab === 'generate' ? '代码需求描述' :
             activeTab === 'review' ? '待审查代码' : '代码或功能描述'}
          </h3>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={activeTab === 'generate' ? '描述您想要生成的功能...' :
                     activeTab === 'review' ? '粘贴需要审查的代码...' :
                     '描述代码功能或粘贴代码...'}
            rows={12}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none font-mono text-sm"
          />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full mt-4 bg-gradient-to-r from-primary-500 to-primary-700 text-white py-3 px-6 rounded-xl font-bold hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? '生成中...' : '生成代码'}</span>
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              {activeTab === 'generate' ? '生成的代码' :
               activeTab === 'review' ? '审查结果' : '生成的文档'}
            </h3>
            {generatedCode && (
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
          <div className="min-h-[340px] px-4 py-3 bg-gray-900 rounded-xl overflow-auto">
            {generatedCode ? (
              <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap">{generatedCode}</pre>
            ) : (
              <p className="text-gray-500 text-center py-12">代码结果将显示在这里</p>
            )}
          </div>
        </div>
      </div>

      {mockCodeGenerateResults.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-primary-600" />
            生成历史
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockCodeGenerateResults.map((result) => (
              <div key={result.id} className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900 mb-1">{result.description}</p>
                <p className="text-xs text-gray-500">{result.language} · {result.createdAt}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AICodePage
