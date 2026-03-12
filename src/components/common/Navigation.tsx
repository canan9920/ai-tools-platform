import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Server, UserPlus, DollarSign, MessageSquare, Image, FileText, Mic, Code, BarChart3, Briefcase, Sparkles } from 'lucide-react'

const Navigation: React.FC = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/server', icon: Server, label: '服务器管理', group: '系统管理' },
    { path: '/register', icon: UserPlus, label: '用户注册', group: '系统管理' },
    { path: '/recharge', icon: DollarSign, label: '充值中心', group: '系统管理' },
    { path: '/ai-chat', icon: MessageSquare, label: 'AI对话', group: 'AI功能' },
    { path: '/ai-image', icon: Image, label: 'AI图像生成', group: 'AI功能' },
    { path: '/ai-text', icon: FileText, label: 'AI文本处理', group: 'AI功能' },
    { path: '/ai-audio', icon: Mic, label: 'AI音频处理', group: 'AI功能' },
    { path: '/ai-code', icon: Code, label: 'AI代码辅助', group: 'AI功能' },
    { path: '/ai-data', icon: BarChart3, label: 'AI数据分析', group: 'AI功能' },
    { path: '/ai-office', icon: Briefcase, label: 'AI办公效率', group: 'AI功能' },
    { path: '/ai-creative', icon: Sparkles, label: 'AI创意工具', group: 'AI功能' }
  ]

  const groups = Array.from(new Set(menuItems.map(item => item.group)))

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-full">
        <div className="flex items-center justify-between h-full">
          <Link to="/" className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-primary-500" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
              AI工具合集
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            {groups.map(group => (
              <div key={group} className="flex items-center space-x-1">
                {menuItems
                  .filter(item => item.group === group)
                  .map(item => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.path
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                          isActive
                            ? 'bg-primary-50 text-primary-600'
                            : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    )
                  })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
