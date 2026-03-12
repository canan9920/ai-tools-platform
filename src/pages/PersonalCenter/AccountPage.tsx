import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const AccountPage: React.FC = () => {
  const [transactions] = useState([
    { id: 1, type: '充值', amount: 100, date: '2024-01-15 10:30', status: '成功' },
    { id: 2, type: '消费', amount: -10, date: '2024-01-14 15:20', status: '成功' },
    { id: 3, type: '充值', amount: 50, date: '2024-01-10 09:00', status: '成功' },
    { id: 4, type: '消费', amount: -25, date: '2024-01-08 14:45', status: '成功' }
  ])

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '24px',
        color: '#1f2937'
      }}>
        我的账户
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
                color: '#4b5563',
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
                backgroundColor: '#1890FF',
                color: '#ffffff',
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
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          {/* 账户概览 */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#1f2937',
              marginBottom: '24px'
            }}>
              账户概览
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px'
            }}>
              <div style={{
                padding: '20px',
                backgroundColor: '#f0f9ff',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  marginBottom: '8px'
                }}>
                  余额
                </div>
                <div style={{
                  fontSize: '32px',
                  fontWeight: 'bold',
                  color: '#1890FF'
                }}>
                  ¥115.00
                </div>
              </div>
              <div style={{
                padding: '20px',
                backgroundColor: '#ecfdf5',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  marginBottom: '8px'
                }}>
                  总充值
                </div>
                <div style={{
                  fontSize: '32px',
                  fontWeight: 'bold',
                  color: '#10b981'
                }}>
                  ¥150.00
                </div>
              </div>
              <div style={{
                padding: '20px',
                backgroundColor: '#fef3c7',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  marginBottom: '8px'
                }}>
                  总消费
                </div>
                <div style={{
                  fontSize: '32px',
                  fontWeight: 'bold',
                  color: '#f59e0b'
                }}>
                  ¥35.00
                </div>
              </div>
            </div>
          </div>

          {/* 交易记录 */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px'
            }}>
              <h2 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#1f2937',
                margin: 0
              }}>
                交易记录
              </h2>
              <Link
                to="/recharge"
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  backgroundColor: '#1890FF',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: '500',
                  fontSize: '14px'
                }}
              >
                立即充值
              </Link>
            </div>

            <div style={{
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              overflow: 'hidden'
            }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f9fafb' }}>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#6b7280'
                    }}>
                      交易类型
                    </th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#6b7280'
                    }}>
                      金额
                    </th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#6b7280'
                    }}>
                      时间
                    </th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#6b7280'
                    }}>
                      状态
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        color: '#1f2937'
                      }}>
                        {transaction.type}
                      </td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        color: transaction.amount > 0 ? '#10b981' : '#ef4444'
                      }}>
                        {transaction.amount > 0 ? '+' : ''}¥{Math.abs(transaction.amount)}
                      </td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        color: '#4b5563'
                      }}>
                        {transaction.date}
                      </td>
                      <td style={{
                        padding: '16px'
                      }}>
                        <span style={{
                          padding: '4px 12px',
                          borderRadius: '9999px',
                          fontSize: '12px',
                          fontWeight: '500',
                          backgroundColor: '#ecfdf5',
                          color: '#10b981'
                        }}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountPage
