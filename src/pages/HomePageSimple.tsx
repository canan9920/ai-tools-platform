import React from 'react'
import { Link } from 'react-router-dom'

const HomePageSimple: React.FC = () => {
  const features = [
    { path: '/ai-video', label: 'AI视频生成', desc: '文字描述生成精美视频', icon: '🎬' },
    { path: '/ai-image', label: 'AI图像生成', desc: '文字描述生成精美图片', icon: '🎨' },
    { path: '/ai-text', label: 'AI文本处理', desc: '文本生成、翻译和优化', icon: '📝' },
    { path: '/ai-chat', label: 'AI对话', desc: '智能聊天机器人问答系统', icon: '💬' }
  ]

  const cardStyle = {
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '32px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'block'
  }

  const cardHoverStyle = {
    transform: 'translateY(-4px)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
    borderColor: '#1890FF'
  }

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #1890FF 0%, #722ED1 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: '0 0 20px 0'
        }}>
          AI工具合集平台
        </h1>
        <p style={{
          fontSize: '20px',
          color: '#6b7280',
          marginBottom: '40px'
        }}>
          一站式AI工具解决方案，提升您的工作效率
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link to="/ai-chat" style={{
            background: 'linear-gradient(135deg, #1890FF 0%, #096DD9 100%)',
            color: '#ffffff',
            padding: '12px 32px',
            borderRadius: '8px',
            fontWeight: 'bold',
            textDecoration: 'none',
            boxShadow: '0 4px 6px rgba(24, 144, 255, 0.3)'
          }}>
            开始使用
          </Link>
          <Link to="/register" style={{
            border: '2px solid #1890FF',
            color: '#1890FF',
            padding: '12px 32px',
            borderRadius: '8px',
            fontWeight: 'bold',
            textDecoration: 'none'
          }}>
            注册账号
          </Link>
        </div>
      </div>

      {/* 功能卡片区域 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        marginBottom: '40px',
        marginTop: '40px'
      }}>
        {features.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            style={cardStyle}
            onMouseEnter={(e) => {
              Object.assign(e.currentTarget.style, cardHoverStyle)
            }}
            onMouseLeave={(e) => {
              Object.assign(e.currentTarget.style, cardStyle)
            }}
          >
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #1890FF 0%, #722ED1 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              fontSize: '32px'
            }}>
              {item.icon}
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: '12px'
            }}>
              {item.label}
            </h3>
            <p style={{
              fontSize: '15px',
              color: '#6b7280',
              lineHeight: '1.6'
            }}>
              {item.desc}
            </p>
          </Link>
        ))}
      </div>

      {/* 底部统计数据 - 横向排列 */}
      <div style={{
        backgroundColor: '#f9fafb',
        borderRadius: '16px',
        padding: '40px 60px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        marginBottom: '40px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: '#1890FF',
              marginBottom: '8px'
            }}>
              10+
            </div>
            <div style={{ color: '#6b7280', fontSize: '16px' }}>
              功能模块
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: '#1890FF',
              marginBottom: '8px'
            }}>
              8
            </div>
            <div style={{ color: '#6b7280', fontSize: '16px' }}>
              AI工具
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: '#1890FF',
              marginBottom: '8px'
            }}>
              100%
            </div>
            <div style={{ color: '#6b7280', fontSize: '16px' }}>
              免费使用
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePageSimple
