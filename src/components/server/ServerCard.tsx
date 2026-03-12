import React from 'react'
import { Server } from 'lucide-react'
import { Server as ServerType } from '../../types'
import { formatPercentage } from '../../utils/formatter'

interface ServerCardProps {
  server: ServerType
  onSelect: (server: ServerType) => void
  isSelected: boolean
}

const ServerCard: React.FC<ServerCardProps> = ({ server, onSelect, isSelected }) => {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    warning: 'bg-yellow-500'
  }

  const statusText = {
    online: '在线',
    offline: '离线',
    warning: '警告'
  }

  return (
    <div
      onClick={() => onSelect(server)}
      className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer border-2 ${
        isSelected ? 'border-primary-500 shadow-md' : 'border-transparent hover:border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center`}>
            <Server className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{server.name}</h3>
            <p className="text-sm text-gray-500">{server.ip}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`w-2 h-2 rounded-full ${statusColors[server.status]} animate-pulse`} />
          <span className="text-sm text-gray-600">{statusText[server.status]}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">CPU使用率</span>
            <span className="font-medium text-gray-900">{formatPercentage(server.cpu)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                server.cpu > 80 ? 'bg-red-500' : server.cpu > 60 ? 'bg-yellow-500' : 'bg-primary-500'
              }`}
              style={{ width: `${server.cpu}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">内存使用率</span>
            <span className="font-medium text-gray-900">{formatPercentage(server.memory)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                server.memory > 80 ? 'bg-red-500' : server.memory > 60 ? 'bg-yellow-500' : 'bg-primary-500'
              }`}
              style={{ width: `${server.memory}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">网络流量</span>
            <span className="font-medium text-gray-900">{formatPercentage(server.network)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="h-2 rounded-full bg-primary-500 transition-all duration-300" style={{ width: `${server.network}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">位置</span>
          <span className="font-medium text-gray-700">{server.location}</span>
        </div>
      </div>
    </div>
  )
}

export default ServerCard
