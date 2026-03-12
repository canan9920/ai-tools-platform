import React, { useState } from 'react'
import { Briefcase, FileText, Calendar, Users, Upload } from 'lucide-react'
import { mockOfficeProcessResults } from '../data/mockData'

const AIOfficePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'document' | 'meeting' | 'schedule'>('document')
  const [isProcessing, setIsProcessing] = useState(false)

  const tabs = [
    { id: 'document', label: '文档处理', icon: FileText },
    { id: 'meeting', label: '会议纪要', icon: Users },
    { id: 'schedule', label: '日程规划', icon: Calendar }
  ]

  const handleProcess = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <Briefcase className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI办公效率</h1>
          <p className="text-gray-500 mt-1">智能文档处理、会议纪要生成和日程规划</p>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {activeTab === 'document' ? '上传文档' :
             activeTab === 'meeting' ? '上传会议录音' : '输入日程信息'}
          </h3>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-primary-500 transition-colors cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">点击或拖拽上传文件</p>
              <p className="text-sm text-gray-400">
                {activeTab === 'document' ? '支持 Word, PDF, TXT 格式' :
                 activeTab === 'meeting' ? '支持 MP3, WAV, M4A 格式' :
                 '支持文本描述或日历文件'}
              </p>
            </div>
            <button
              onClick={handleProcess}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white py-3 px-6 rounded-xl font-bold hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              {isProcessing ? '处理中...' : '开始处理'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">处理结果</h3>
          <div className="min-h-[340px] px-4 py-3 bg-gray-50 rounded-xl">
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400">处理结果将显示在这里</p>
            </div>
          </div>
        </div>
      </div>

      {mockOfficeProcessResults.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">处理历史</h2>
          <div className="space-y-3">
            {mockOfficeProcessResults.map((result) => (
              <div key={result.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-primary-600">
                    {result.type === 'document' ? '文档处理' :
                     result.type === 'meeting' ? '会议纪要' : '日程规划'}
                  </span>
                  <span className="text-xs text-gray-400">{result.createdAt}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{result.output}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AIOfficePage
