import React from 'react'
import { Link } from 'react-router-dom'
import { Server, UserPlus, DollarSign, MessageSquare, Image, FileText, Mic, Code, BarChart3, Briefcase, Sparkles, ArrowRight } from 'lucide-react'

const HomePage: React.FC = () => {
  const features = [
    {
      category: '系统管理',
      items: [
        { path: '/server', icon: Server, label: '服务器管理', desc: '实时监控服务器状态和性能' },
        { path: '/register', icon: UserPlus, label: '用户注册', desc: '快速注册新用户账户' },
        { path: '/recharge', icon: DollarSign, label: '充值中心', desc: '便捷的充值和支付服务' }
      ]
    },
    {
      category: 'AI功能',
      items: [
        { path: '/ai-chat', icon: MessageSquare, label: 'AI对话', desc: '智能聊天机器人问答系统' },
        { path: '/ai-image', icon: Image, label: 'AI图像生成', desc: '文字描述生成精美图片' },
        { path: '/ai-text', icon: FileText, label: 'AI文本处理', desc: '文本生成、翻译和优化' },
        { path: '/ai-audio', icon: Mic, label: 'AI音频处理', desc: '语音转文字和文字转语音' },
        { path: '/ai-code', icon: Code, label: 'AI代码辅助', desc: '智能代码生成和审查' },
        { path: '/ai-data', icon: BarChart3, label: 'AI数据分析', desc: '智能数据可视化分析' },
        { path: '/ai-office', icon: Briefcase, label: 'AI办公效率', desc: '提升办公效率的AI工具' },
        { path: '/ai-creative', icon: Sparkles, label: 'AI创意工具', desc: '音乐、视频和创意生成' }
      ]
    }
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="flex items-center justify-center space-x-3 mb-6">
          <Sparkles className="w-12 h-12 text-primary-500" />
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-500 to-purple-600 bg-clip-text text-transparent">
            AI工具合集平台
          </h1>
        </div>
        <p className="text-xl text-gray-600 mb-8">
          一站式AI工具解决方案，提升您的工作效率
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/ai-chat"
            className="bg-gradient-to-r from-primary-500 to-primary-700 text-white px-8 py-3 rounded-xl font-bold hover:from-primary-600 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
          >
            <span>开始使用</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/server"
            className="border-2 border-primary-500 text-primary-600 px-8 py-3 rounded-xl font-bold hover:bg-primary-50 transition-all duration-300"
          >
            了解更多
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      {features.map((section) => (
        <div key={section.category}>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{section.category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {section.items.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
                  <div className="flex items-center text-primary-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>立即体验</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      ))}

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm text-center">
          <div className="text-4xl font-bold text-primary-600 mb-2">11+</div>
          <div className="text-gray-600">功能模块</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm text-center">
          <div className="text-4xl font-bold text-primary-600 mb-2">8</div>
          <div className="text-gray-600">AI工具</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm text-center">
          <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
          <div className="text-gray-600">免费使用</div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
