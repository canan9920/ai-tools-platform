import React from 'react'
import { Cpu, HardDrive, Network, Activity, Zap } from 'lucide-react'
import { Server as ServerType } from '../../types'
import { formatPercentage } from '../../utils/formatter'

interface ServerMonitorProps {
  server: ServerType
}

const ServerMonitor: React.FC<ServerMonitorProps> = ({ server }) => {
  const stats = [
    { icon: Cpu, label: 'CPU使用率', value: server.cpu, unit: '%', color: 'blue' },
    { icon: HardDrive, label: '内存使用率', value: server.memory, unit: '%', color: 'purple' },
    { icon: Network, label: '网络流量', value: server.network, unit: '%', color: 'green' },
    { icon: Activity, label: '系统负载', value: Math.round((server.cpu + server.memory) / 2), unit: '%', color: 'orange' },
    { icon: Zap, label: '运行时间', value: '99.9', unit: '%', color: 'yellow' }
  ]

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
    yellow: 'from-yellow-500 to-yellow-600'
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 mb-6">{server.name} - 实时监控</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses[stat.color]} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-gray-900">
                  {stat.value}
                  <span className="text-sm font-normal text-gray-500 ml-1">{stat.unit}</span>
                </span>
              </div>
              <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${colorClasses[stat.color]} transition-all duration-300`}
                  style={{ width: `${stat.value}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">服务器状态信息</h3>
            <p className="text-sm text-blue-700">
              IP地址: {server.ip} | 位置: {server.location} | 状态: {server.status === 'online' ? '正常运行' : server.status === 'warning' ? '警告' : '离线'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServerMonitor
