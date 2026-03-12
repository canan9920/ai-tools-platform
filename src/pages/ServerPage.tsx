import React, { useState } from 'react'
import { Server, Cpu, Activity } from 'lucide-react'
import { mockServers } from '../data/mockData'
import ServerCard from '../components/server/ServerCard'
import ServerMonitor from '../components/server/ServerMonitor'
import { Server as ServerType } from '../types'

const ServerPage: React.FC = () => {
  const [selectedServer, setSelectedServer] = useState<ServerType | null>(mockServers[0])

  const onlineCount = mockServers.filter(s => s.status === 'online').length
  const avgLoad = Math.round(mockServers.reduce((acc, s) => acc + s.cpu, 0) / mockServers.length)

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <Server className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">服务器管理</h1>
          <p className="text-gray-500 mt-1">实时监控和管理您的服务器资源</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">在线服务器</p>
              <p className="text-3xl font-bold text-gray-900">{onlineCount}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <Server className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">总服务器数</p>
              <p className="text-3xl font-bold text-gray-900">{mockServers.length}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">平均负载</p>
              <p className="text-3xl font-bold text-gray-900">{avgLoad}%</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {selectedServer && <ServerMonitor server={selectedServer} />}

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">服务器列表</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockServers.map(server => (
            <ServerCard
              key={server.id}
              server={server}
              onSelect={setSelectedServer}
              isSelected={selectedServer?.id === server.id}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ServerPage
