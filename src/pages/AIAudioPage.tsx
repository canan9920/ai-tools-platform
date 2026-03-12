import React, { useState } from 'react'
import { Mic, Volume2, Upload, Play } from 'lucide-react'
import { mockAudioProcessResults } from '../data/mockData'

const AIAudioPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stt' | 'tts' | 'denoise'>('stt')
  const [isProcessing, setIsProcessing] = useState(false)
  const [inputText, setInputText] = useState('')
  const [resultText, setResultText] = useState('')

  const tabs = [
    { id: 'stt', label: '语音转文字', icon: Mic },
    { id: 'tts', label: '文字转语音', icon: Volume2 },
    { id: 'denoise', label: '音频降噪', icon: Upload }
  ]

  const handleProcess = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setResultText('处理完成！这是一个模拟的结果。')
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <Mic className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI音频处理</h1>
          <p className="text-gray-500 mt-1">智能语音识别、合成和音频处理</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex space-x-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {activeTab === 'stt' ? '上传音频文件' :
               activeTab === 'tts' ? '输入文本内容' : '上传需要降噪的音频'}
            </h3>
            <div className="space-y-4">
              {activeTab === 'tts' ? (
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="请输入要转换为语音的文本..."
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                />
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-primary-500 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">点击或拖拽上传音频文件</p>
                  <p className="text-sm text-gray-400">支持 MP3, WAV, M4A 格式</p>
                </div>
              )}
              <button
                onClick={handleProcess}
                disabled={isProcessing || (activeTab === 'tts' && !inputText.trim())}
                className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white py-3 px-6 rounded-xl font-bold hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {isProcessing ? '处理中...' : '开始处理'}
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">处理结果</h3>
            <div className="min-h-[280px] px-4 py-3 bg-gray-50 rounded-xl flex items-center justify-center">
              {resultText ? (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-gray-700">{resultText}</p>
                </div>
              ) : (
                <p className="text-gray-400">处理结果将显示在这里</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {mockAudioProcessResults.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">处理历史</h2>
          <div className="space-y-3">
            {mockAudioProcessResults.map((result) => (
              <div key={result.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">
                    {result.type === 'stt' ? '语音转文字' :
                     result.type === 'tts' ? '文字转语音' : '音频降噪'}
                  </p>
                  <p className="text-sm text-gray-500">时长: {result.duration}秒</p>
                </div>
                <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Play className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AIAudioPage
