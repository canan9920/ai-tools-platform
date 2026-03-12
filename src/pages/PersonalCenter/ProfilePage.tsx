import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const ProfilePage: React.FC = () => {
  const [formData, setFormData] = useState({
    nickname: '用户',
    email: 'user@example.com',
    phone: '',
    bio: ''
  })
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    // 模拟保存
    setTimeout(() => {
      setIsSaving(false)
      alert('保存成功')
    }, 1000)
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '24px',
        color: '#1f2937'
      }}>
        编辑资料
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: '24px'
      }}>
        {/* 左侧导航 */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          height: 'fit-content'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            <Link
              to="/personal-center/profile"
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                backgroundColor: '#1890FF',
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <span>👤</span>
              编辑资料
            </Link>
            <Link
              to="/personal-center/account"
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                color: '#4b5563',
                textDecoration: 'none',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <span>💳</span>
              我的账户
            </Link>
            <Link
              to="/personal-center/settings"
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                color: '#4b5563',
                textDecoration: 'none',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <span>⚙️</span>
              设置
            </Link>
          </div>
        </div>

        {/* 右侧内容 */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          {/* 头像上传 */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            marginBottom: '32px',
            paddingBottom: '32px',
            borderBottom: '1px solid #e5e7eb'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              backgroundColor: '#1890FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontSize: '48px',
              fontWeight: 'bold'
            }}>
              {formData.nickname.charAt(0)}
            </div>
            <div>
              <button style={{
                padding: '10px 24px',
                borderRadius: '8px',
                backgroundColor: '#1890FF',
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: '500',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '8px'
              }}>
                更换头像
              </button>
              <p style={{
                fontSize: '12px',
                color: '#6b7280'
              }}>
                支持 JPG、PNG 格式，最大 5MB
              </p>
            </div>
          </div>

          {/* 基本信息 */}
          <h2 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '24px'
          }}>
            基本信息
          </h2>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#1f2937',
              marginBottom: '6px'
            }}>
              昵称
            </label>
            <input
              type="text"
              value={formData.nickname}
              onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
              style={{
                width: '100%',
                maxWidth: '400px',
                padding: '10px 12px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#1f2937',
              marginBottom: '6px'
            }}>
              邮箱
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{
                width: '100%',
                maxWidth: '400px',
                padding: '10px 12px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#1f2937',
              marginBottom: '6px'
            }}>
              手机号
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="请输入手机号"
              style={{
                width: '100%',
                maxWidth: '400px',
                padding: '10px 12px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#1f2937',
              marginBottom: '6px'
            }}>
              个人简介
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="介绍一下你自己..."
              style={{
                width: '100%',
                minHeight: '100px',
                padding: '10px 12px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{
            display: 'flex',
            gap: '12px'
          }}>
            <button
              onClick={handleSave}
              disabled={isSaving}
              style={{
                padding: '12px 32px',
                borderRadius: '8px',
                backgroundColor: isSaving ? '#9ca3af' : '#1890FF',
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: 'bold',
                border: 'none',
                cursor: isSaving ? 'not-allowed' : 'pointer'
              }}
            >
              {isSaving ? '保存中...' : '保存更改'}
            </button>
            <button
              style={{
                padding: '12px 32px',
                borderRadius: '8px',
                backgroundColor: '#ffffff',
                color: '#4b5563',
                fontSize: '14px',
                fontWeight: '500',
                border: '2px solid #e5e7eb',
                cursor: 'pointer'
              }}
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
