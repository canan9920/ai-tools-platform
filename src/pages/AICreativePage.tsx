import React, { useState } from 'react'
import { Sparkles, Music, Video, Box, Wand2 } from 'lucide-react'
import { mockCreativeWorks } from '../data/mockData'

const AICreativePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'music' | 'video' | 'model'>('music')
  const [isGenerating, setIsGenerating] = useState(false)
  const [prompt, setPrompt] = useState('')

  const tabs = [
    { id: 'music', label: 'AI音乐生成', icon: Music },
    { id: 'video', label: 'AI视频创作', icon: Video },
    { id: 'model', label: '3D模型生成', icon: Box }
  ]

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI创意工具</h1>
          <p className="text-gray-500 mt-1">AI音乐生成、视频创作和3D模型设计</p>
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
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {activeTab === 'music' ? '音乐生成参数' :
           activeTab === 'video' ? '视频创作描述' :
           '3D模型描述'}
        </h3>
        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={activeTab === 'music' ? '描述您想要生成的音乐风格，例如：轻快的电子音乐，适合做背景音乐...' :
                     activeTab === 'video' ? '描述视频内容和风格，例如：一个科技感的开场动画，展示AI技术...' :
                     '描述3D模型的外观和细节，例如：一个未来感的机器人，金属质感...'}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">时长/长度</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>30秒</option>
                <option>1分钟</option>
                <option>3分钟</option>
                <option>5分钟</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">风格</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>现代风格</option>
                <option>复古风格</option>
                <option>科技风格</option>
                <option>艺术风格</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">分辨率</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>720p</option>
                <option>1080p</option>
                <option>4K</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <Wand2 className="w-5 h-5" />
            <span>{isGenerating ? '生成中...' : '开始生成'}</span>
          </button>
        </div>
      </div>

      {mockCreativeWorks.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">生成的作品</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCreativeWorks.map((work) => (
              <div key={work.id} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow duration-300">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mb-4">
                  {work.type === 'music' && <Music className="w-6 h-6 text-white" />}
                  {work.type === 'video' && <Video className="w-6 h-6 text-white" />}
                  {work.type === 'model' && <Box className="w-6 h-6 text-white" />}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{work.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{work.createdAt}</p>
                <div className="flex space-x-2">
                  <button className="flex-1 bg-primary-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors">
                    预览
                  </button>
                  <button className="flex-1 border border-primary-500 text-primary-500 py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-50 transition-colors">
                    下载
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AICreativePage
