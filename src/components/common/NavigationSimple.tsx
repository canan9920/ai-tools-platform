import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

interface NavigationSimpleProps {
  isLoggedIn?: boolean
  userInfo?: {
    avatar?: string
    nickname?: string
  }
}

const NavigationSimple: React.FC<NavigationSimpleProps> = ({ isLoggedIn = false, userInfo }) => {
  const location = useLocation()
  const [showPersonalCenter, setShowPersonalCenter] = useState(false)

  const menuItems = [
    { path: '/ai-chat', label: 'AI对话' },
    { path: '/ai-image', label: 'AI图像生成' },
    { path: '/ai-text', label: 'AI文本处理' },
    { path: '/ai-video', label: 'AI视频生成' },
    { path: '/ai-audio', label: 'AI音频处理' },
    { path: '/ai-code', label: 'AI代码辅助' },
    { path: '/ai-data', label: 'AI数据分析' },
    { path: '/ai-office', label: 'AI办公效率' },
    { path: '/ai-creative', label: 'AI创意工具' },
    ...(isLoggedIn ? [] : [
      { path: '/login', label: '登录', isPrimary: true, isOutline: true },
      { path: '/register', label: '注册', isPrimary: true },
      { path: '/recharge', label: '充值', isRecharge: true }
    ])
  ]

  const navItemStyle = {
    padding: '8px 16px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer'
  }

  const rechargeItemStyle: React.CSSProperties = {
    display: 'flex',
    backgroundColor: '#ffffff',
    border: '2px solid #1890FF',
    borderRadius: '8px',
    padding: '8px 16px',
    boxShadow: '0 2px 8px rgba(24, 144, 255, 0.2)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    textDecoration: 'none',
    alignItems: 'center',
    gap: '4px'
  }

  const personalCenterItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    border: '2px solid #1890FF',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  }

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '64px',
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb',
      zIndex: 1000,
      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 16px',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none'
        }}>
          <span style={{ fontSize: '32px' }}>✨</span>
          <span style={{
            fontSize: '20px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #1890FF 0%, #722ED1 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            AI工具合集
          </span>
        </Link>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          justifyContent: 'flex-end'
        }}>
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path
            const isPrimary = (item as any).isPrimary
            const isOutline = (item as any).isOutline
            const isRecharge = (item as any).isRecharge

            return (
              <Link
                key={index}
                to={item.path}
                style={{
                  ...(isRecharge ? rechargeItemStyle : navItemStyle),
                  backgroundColor: isRecharge ? '#ffffff' : (isOutline ? 'transparent' : (isPrimary ? '#1890FF' : (isActive ? '#E6F7FF' : 'transparent'))),
                  color: isRecharge ? '#1f2937' : (isOutline ? '#1f2937' : (isPrimary ? '#ffffff' : (isActive ? '#1f2937' : '#4b5563'))),
                  border: isRecharge ? '2px solid #1890FF' : (isOutline ? '2px solid #1890FF' : 'none'),
                  display: isRecharge ? 'flex' : 'inline-block',
                  alignItems: isRecharge ? 'center' : 'auto',
                  gap: isRecharge ? '4px' : '0'
                }}
                onMouseEnter={(e) => {
                  if (isRecharge) {
                    Object.assign(e.currentTarget.style, {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(24, 144, 255, 0.3)',
                      backgroundColor: '#f0f9ff'
                    })
                  }
                }}
                onMouseLeave={(e) => {
                  if (isRecharge) {
                    Object.assign(e.currentTarget.style, {
                      transform: 'translateY(0)',
                      boxShadow: '0 2px 8px rgba(24, 144, 255, 0.2)',
                      backgroundColor: '#ffffff'
                    })
                  }
                }}
              >
                {isRecharge && <span style={{ fontSize: '20px' }}>💳</span>}
                <span style={{
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#1f2937'
                }}>
                  {item.label}
                </span>
              </Link>
            )
          })}

          {isLoggedIn && (
            <div style={{ position: 'relative' }}>
              <div
                style={personalCenterItemStyle}
                onClick={() => setShowPersonalCenter(!showPersonalCenter)}
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, {
                    backgroundColor: '#f0f9ff'
                  })
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, {
                    backgroundColor: '#ffffff'
                  })
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: '#1890FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontSize: '18px',
                  fontWeight: 'bold'
                }}>
                  {userInfo?.nickname?.charAt(0) || 'U'}
                </div>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#1f2937'
                }}>
                  {userInfo?.nickname || '用户'}
                </span>
              </div>

              {showPersonalCenter && (
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: '0',
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  padding: '8px 0',
                  minWidth: '240px',
                  zIndex: 1001
                }}>
                  <div style={{
                    padding: '16px',
                    borderBottom: '1px solid #e5e7eb',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      backgroundColor: '#1890FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '28px',
                      fontWeight: 'bold'
                    }}>
                      {userInfo?.nickname?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div style={{
                        fontSize: '16px',
                        fontWeight: 'bold',
                        color: '#1f2937',
                        marginBottom: '4px'
                      }}>
                        {userInfo?.nickname || '用户'}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        color: '#6b7280'
                      }}>
                        点击编辑资料
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/personal-center/profile"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      color: '#1f2937',
                      textDecoration: 'none',
                      transition: 'backgroundColor 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>👤</span>
                    <span style={{ fontSize: '14px' }}>编辑资料</span>
                  </Link>

                  <Link
                    to="/personal-center/account"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      color: '#1f2937',
                      textDecoration: 'none',
                      transition: 'backgroundColor 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>💳</span>
                    <span style={{ fontSize: '14px' }}>我的账户</span>
                  </Link>

                  <Link
                    to="/recharge"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      color: '#1f2937',
                      textDecoration: 'none',
                      transition: 'backgroundColor 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>💰</span>
                    <span style={{ fontSize: '14px' }}>充值中心</span>
                  </Link>

                  <Link
                    to="/personal-center/settings"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      color: '#1f2937',
                      textDecoration: 'none',
                      transition: 'backgroundColor 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>⚙️</span>
                    <span style={{ fontSize: '14px' }}>设置</span>
                  </Link>

                  <div style={{
                    height: '1px',
                    backgroundColor: '#e5e7eb',
                    margin: '4px 0'
                  }}></div>

                  <Link
                    to="/logout"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      color: '#dc2626',
                      textDecoration: 'none',
                      transition: 'backgroundColor 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#fef2f2'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>🚪</span>
                    <span style={{ fontSize: '14px' }}>退出登录</span>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default NavigationSimple
