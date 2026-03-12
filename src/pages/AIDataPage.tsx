import React, { useState } from 'react'
import { BarChart3, TrendingUp, Upload } from 'lucide-react'
import { mockDataAnalysisResults } from '../data/mockData'
import { LineChart, Line as RechartsLine, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const AIDataPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visualize' | 'predict' | 'anomaly'>('visualize')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const tabs = [
    { id: 'visualize', label: '数据可视化', icon: BarChart3 },
    { id: 'predict', label: '趋势预测', icon: TrendingUp },
    { id: 'anomaly', label: '异常检测', icon: BarChart3 }
  ]

  const COLORS = ['#1890FF', '#52C41A', '#FAAD14', '#FF4D4F', '#722ED1']

  const pieData = [
    { name: '产品A', value: 400 },
    { name: '产品B', value: 300 },
    { name: '产品C', value: 200 },
    { name: '产品D', value: 100 },
  ]

  const [chartData, setChartData] = useState([
    { name: '1月', value: 120, 指数: 85 },
    { name: '2月', value: 150, 指数: 92 },
    { name: '3月', value: 180, 指数: 78 },
    { name: '4月', value: 200, 指数: 95 },
    { name: '5月', value: 220, 指数: 88 },
  ])

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setChartData(prev => prev.map(item => ({
        ...item,
        value: Math.floor(item.value * (1 + Math.random() * 0.2))
      })))
      setIsAnalyzing(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <BarChart3 className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI数据分析</h1>
          <p className="text-gray-500 mt-1">智能数据可视化、趋势预测和异常检测</p>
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
          <h3 className="text-lg font-bold text-gray-900 mb-4">数据上传</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-primary-500 transition-colors cursor-pointer mb-4">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">点击或拖拽上传数据文件</p>
            <p className="text-sm text-gray-400">支持 CSV, Excel, JSON 格式</p>
          </div>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white py-3 px-6 rounded-xl font-bold hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            {isAnalyzing ? '分析中...' : '开始分析'}
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">数据可视化</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">趋势图</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '8px', 
                      border: 'none', 
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                    }}
                  />
                  <RechartsLine 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#1890FF" 
                    strokeWidth={3}
                    dot={{ fill: '#1890FF', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 7, stroke: '#1890FF', strokeWidth: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">分布图</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => entry.name}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {mockDataAnalysisResults.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">分析洞察</h2>
          <div className="space-y-3">
            {mockDataAnalysisResults[0].insights.map((insight, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">{index + 1}</span>
                </div>
                <p className="text-gray-700">{insight}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AIDataPage
