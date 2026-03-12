import React, { useState } from 'react'
import { Wallet, CreditCard, TrendingUp, History, CheckCircle } from 'lucide-react'
import { mockCurrentUser, mockRechargeRecords, rechargePlans } from '../data/mockData'
import { formatCurrency, formatDate } from '../utils/formatter'

const RechargePage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(100)
  const [selectedPayment, setSelectedPayment] = useState<'alipay' | 'wechat'>('alipay')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleRecharge = () => {
    if (!selectedPlan) return
    setIsProcessing(true)
    setTimeout(() => {
      setShowSuccess(true)
      setIsProcessing(false)
    }, 1500)
  }

  if (showSuccess) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">充值成功！</h2>
          <p className="text-gray-600 mb-6">您已成功充值 {formatCurrency(selectedPlan! + rechargePlans.find(p => p.amount === selectedPlan)?.bonus || 0)}</p>
          <button
            onClick={() => setShowSuccess(false)}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white py-3 px-6 rounded-lg font-medium hover:from-primary-600 hover:to-primary-800 transition-all duration-300"
          >
            返回充值中心
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">充值中心</h1>
          <p className="text-gray-500 mt-1">为您的账户充值，享受更多AI工具服务</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-100 mb-2">当前余额</p>
            <p className="text-4xl font-bold">{formatCurrency(mockCurrentUser.balance)}</p>
            <p className="text-primary-100 mt-2">账户等级：{mockCurrentUser.level}</p>
          </div>
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
            <CreditCard className="w-10 h-10 text-white" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
          选择充值套餐
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {rechargePlans.map((plan) => (
            <button
              key={plan.amount}
              onClick={() => setSelectedPlan(plan.amount)}
              className={`relative rounded-xl p-4 border-2 transition-all duration-300 ${
                selectedPlan === plan.amount
                  ? 'border-primary-500 bg-primary-50 shadow-md'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                    热门
                  </span>
                </div>
              )}
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(plan.amount)}</p>
              <p className="text-sm text-gray-500 mt-1">赠送 {formatCurrency(plan.bonus)}</p>
              <p className="text-xs text-primary-600 mt-2">实得 {formatCurrency(plan.amount + plan.bonus)}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <CreditCard className="w-5 h-5 mr-2 text-primary-600" />
          选择支付方式
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setSelectedPayment('alipay')}
            className={`p-6 rounded-xl border-2 transition-all duration-300 flex items-center justify-center space-x-3 ${
              selectedPayment === 'alipay'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <span className="font-medium text-gray-900">支付宝</span>
          </button>

          <button
            onClick={() => setSelectedPayment('wechat')}
            className={`p-6 rounded-xl border-2 transition-all duration-300 flex items-center justify-center space-x-3 ${
              selectedPayment === 'wechat'
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 hover:border-green-300'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-green-600" />
            </div>
            <span className="font-medium text-gray-900">微信支付</span>
          </button>
        </div>
      </div>

      <button
        onClick={handleRecharge}
        disabled={!selectedPlan || isProcessing}
        className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-primary-600 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
      >
        {isProcessing ? '处理中...' : `确认充值 ${formatCurrency(selectedPlan || 0)}`}
      </button>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <History className="w-5 h-5 mr-2 text-primary-600" />
          充值记录
        </h2>
        <div className="space-y-3">
          {mockRechargeRecords.map((record) => (
            <div key={record.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{formatCurrency(record.amount)}</p>
                <p className="text-sm text-gray-500">{record.paymentMethod} · {formatDate(record.createdAt)}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                record.status === 'success' ? 'bg-green-100 text-green-700' :
                record.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {record.status === 'success' ? '成功' : record.status === 'pending' ? '处理中' : '失败'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RechargePage
