import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

console.log('=== AI工具合集平台启动 ===')

const root = document.getElementById('root')

if (!root) {
  console.error('找不到root元素！')
} else {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
  console.log('React应用已成功挂载')
}
