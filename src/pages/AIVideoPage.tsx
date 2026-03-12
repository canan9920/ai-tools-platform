import React, { useState } from 'react'

const AIVideoPage: React.FC = () => {
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState('10')
  const [style, setStyle] = useState('realistic')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedVideo, setGeneratedVideo] = useState('')

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('请输入视频描述')
      return
    }

    setIsGenerating(true)
    // 模拟生成视频
    setTimeout(() => {
      setIsGenerating(false)
      setGeneratedVideo('video-placeholder')
    }, 3000)
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, #1890FF 0%, #722ED1 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        AI视频生成
      </h1>

      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        marginBottom: '24px'
      }}>
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '16px',
            fontWeight: '500',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            视频描述
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="请描述您想要生成的视频内容..."
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '12px',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '16px',
            fontWeight: '500',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            视频时长（秒）
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            style={{
              width: '100%',
              maxWidth: '200px',
              padding: '10px 12px',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              backgroundColor: '#ffffff'
            }}
          >
            <option value="5">5秒</option>
            <option value="10">10秒</option>
            <option value="15">15秒</option>
            <option value="30">30秒</option>
            <option value="60">60秒</option>
          </select>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '16px',
            fontWeight: '500',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            视频风格
          </label>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {['realistic', 'cartoon', 'artistic', 'anime'].map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '8px',
                  border: `2px solid ${style === s ? '#1890FF' : '#e5e7eb'}`,
                  backgroundColor: style === s ? '#1890FF' : '#ffffff',
                  color: style === s ? '#ffffff' : '#4b5563',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {s === 'realistic' ? '写实风格' : s === 'cartoon' ? '卡通风格' : s === 'artistic' ? '艺术风格' : '动漫风格'}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          style={{
            padding: '12px 32px',
            borderRadius: '8px',
            backgroundColor: isGenerating ? '#9ca3af' : '#1890FF',
            color: '#ffffff',
            fontSize: '16px',
            fontWeight: 'bold',
            border: 'none',
            cursor: isGenerating ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          {isGenerating ? '生成中...' : '生成视频'}
        </button>
      </div>

      {generatedVideo && (
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '16px'
          }}>
            生成的视频
          </h2>
          <div style={{
            aspectRatio: '16/9',
            backgroundColor: '#f3f4f6',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px'
          }}>
            🎬
          </div>
          <div style={{
            marginTop: '16px',
            display: 'flex',
            gap: '12px'
          }}>
            <button style={{
              padding: '10px 24px',
              borderRadius: '8px',
              backgroundColor: '#1890FF',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer'
            }}>
              下载视频
            </button>
            <button style={{
              padding: '10px 24px',
              borderRadius: '8px',
              backgroundColor: '#ffffff',
              color: '#4b5563',
              fontSize: '14px',
              fontWeight: '500',
              border: '2px solid #e5e7eb',
              cursor: 'pointer'
            }}>
              重新生成
            </button>
          </div>
        </div>
      )}

      <div style={{
        marginTop: '32px',
        padding: '24px',
        backgroundColor: '#f9fafb',
        borderRadius: '12px'
      }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '12px'
        }}>
          使用提示
        </h3>
        <ul style={{
          color: '#4b5563',
          lineHeight: '1.8',
          paddingLeft: '20px'
        }}>
          <li>详细描述视频场景、人物、动作等元素</li>
          <li>选择合适的视频时长，时长越长生成时间越长</li>
          <li>尝试不同的风格以获得最佳效果</li>
          <li>生成的视频可以下载到本地</li>
        </ul>
      </div>
    </div>
  )
}

export default AIVideoPage
