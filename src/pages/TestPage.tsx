import React from 'react'

const TestPage: React.FC = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#1890FF', fontSize: '32px' }}>AI工具合集平台</h1>
      <p style={{ fontSize: '18px', marginTop: '20px' }}>测试页面</p>
      <div style={{ marginTop: '20px', padding: '20px', border: '2px solid #1890FF', borderRadius: '8px' }}>
        <p>如果看到这个页面，说明React正常工作！</p>
      </div>
      <div style={{ marginTop: '20px' }}>
        <h2>功能列表</h2>
        <ul style={{ lineHeight: '2' }}>
          <li>✅ 服务器管理</li>
          <li>✅ 用户注册</li>
          <li>✅ 充值中心</li>
          <li>✅ AI对话</li>
          <li>✅ AI图像生成</li>
          <li>✅ AI文本处理</li>
          <li>✅ AI音频处理</li>
          <li>✅ AI代码辅助</li>
          <li>✅ AI数据分析</li>
          <li>✅ AI办公效率</li>
          <li>✅ AI创意工具</li>
        </ul>
      </div>
    </div>
  )
}

export default TestPage
