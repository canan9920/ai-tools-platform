import { Server, User, RechargeRecord, ChatMessage, GeneratedImage, TextProcessResult, AudioProcessResult, CodeGenerateResult, DataAnalysisResult, OfficeProcessResult, CreativeWork } from '../types'

export const mockServers: Server[] = [
  {
    id: '1',
    name: '主服务器-北京',
    ip: '192.168.1.100',
    status: 'online',
    cpu: 65,
    memory: 72,
    network: 45,
    location: '北京'
  },
  {
    id: '2',
    name: '备用服务器-上海',
    ip: '192.168.1.101',
    status: 'online',
    cpu: 42,
    memory: 55,
    network: 32,
    location: '上海'
  },
  {
    id: '3',
    name: '测试服务器-广州',
    ip: '192.168.1.102',
    status: 'warning',
    cpu: 89,
    memory: 91,
    network: 78,
    location: '广州'
  },
  {
    id: '4',
    name: '开发服务器-深圳',
    ip: '192.168.1.103',
    status: 'offline',
    cpu: 0,
    memory: 0,
    network: 0,
    location: '深圳'
  }
]

export const mockCurrentUser: User = {
  id: '1',
  username: 'demo_user',
  email: 'demo@example.com',
  password: '123456',
  balance: 1250.00,
  level: 'VIP会员'
}

export const mockRechargeRecords: RechargeRecord[] = [
  {
    id: '1',
    amount: 100,
    paymentMethod: '支付宝',
    status: 'success',
    createdAt: '2026-03-10 14:30:00'
  },
  {
    id: '2',
    amount: 500,
    paymentMethod: '微信支付',
    status: 'success',
    createdAt: '2026-03-08 09:15:00'
  },
  {
    id: '3',
    amount: 50,
    paymentMethod: '支付宝',
    status: 'success',
    createdAt: '2026-03-05 16:45:00'
  }
]

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'user',
    content: '你好，请介绍一下AI技术',
    timestamp: '2026-03-12 10:00:00'
  },
  {
    id: '2',
    role: 'assistant',
    content: '您好！AI（人工智能）是计算机科学的一个分支，旨在创建能够模拟人类智能的系统。主要包括机器学习、深度学习、自然语言处理、计算机视觉等技术领域。AI技术已广泛应用于图像识别、语音助手、自动驾驶、医疗诊断等领域。',
    timestamp: '2026-03-12 10:00:01'
  },
  {
    id: '3',
    role: 'user',
    content: '能详细解释一下机器学习吗？',
    timestamp: '2026-03-12 10:01:00'
  },
  {
    id: '4',
    role: 'assistant',
    content: '当然可以！机器学习是AI的核心技术之一，它通过算法让计算机从数据中学习规律和模式。主要类型包括：\n\n1. 监督学习：使用标记数据进行训练，如分类和回归\n2. 无监督学习：从无标记数据中发现模式，如聚类\n3. 强化学习：通过试错和奖励机制学习最优策略\n\n机器学习已在推荐系统、金融风控、医疗诊断等场景中发挥重要作用。',
    timestamp: '2026-03-12 10:01:02'
  }
]

export const mockGeneratedImages: GeneratedImage[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=400&fit=crop',
    prompt: '未来城市，赛博朋克风格，霓虹灯',
    createdAt: '2026-03-12 09:30:00'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1683009427666-340595e57e43?w=400&h=400&fit=crop',
    prompt: '抽象艺术，色彩丰富，现代感',
    createdAt: '2026-03-12 09:25:00'
  }
]

export const mockTextProcessResults: TextProcessResult[] = [
  {
    id: '1',
    originalText: '人工智能是计算机科学的一个重要分支',
    processedText: 'AI作为计算机科学的关键领域，正推动技术革命',
    type: 'generate',
    createdAt: '2026-03-12 11:00:00'
  },
  {
    id: '2',
    originalText: '这篇文章详细介绍了人工智能的发展历程...',
    processedText: '本文概述了AI技术的发展进程，从早期符号主义到现代深度学习的演变',
    type: 'summary',
    createdAt: '2026-03-12 10:30:00'
  }
]

export const mockAudioProcessResults: AudioProcessResult[] = [
  {
    id: '1',
    type: 'stt',
    inputUrl: 'audio_input.mp3',
    outputUrl: '',
    text: '这是语音转文字的示例结果',
    duration: 15
  },
  {
    id: '2',
    type: 'tts',
    inputUrl: '',
    outputUrl: 'audio_output.mp3',
    text: '这是文字转语音的示例',
    duration: 8
  }
]

export const mockCodeGenerateResults: CodeGenerateResult[] = [
  {
    id: '1',
    code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  return [...quickSort(left), ...middle, ...quickSort(right)];
}`,
    language: 'JavaScript',
    description: '快速排序算法实现',
    createdAt: '2026-03-12 12:00:00'
  }
]

export const mockDataAnalysisResults: DataAnalysisResult[] = [
  {
    id: '1',
    chartType: 'line',
    data: [
      { name: '1月', value: 120 },
      { name: '2月', value: 150 },
      { name: '3月', value: 180 },
      { name: '4月', value: 200 },
      { name: '5月', value: 220 },
    ],
    insights: ['数据呈现持续上升趋势', '5月份达到峰值', '预计下月将继续增长'],
    createdAt: '2026-03-12 13:00:00'
  }
]

export const mockOfficeProcessResults: OfficeProcessResult[] = [
  {
    id: '1',
    type: 'document',
    input: '项目周报内容...',
    output: '## 项目周报摘要\n\n本周完成了核心功能开发，系统运行稳定...',
    createdAt: '2026-03-12 14:00:00'
  },
  {
    id: '2',
    type: 'meeting',
    input: '会议录音内容...',
    output: '## 会议纪要\n\n**时间**: 2026-03-12\n**参与人**: 张三、李四\n\n**讨论要点**:\n1. 项目进度汇报\n2. 技术方案讨论\n3. 下周计划安排\n',
    createdAt: '2026-03-12 15:00:00'
  }
]

export const mockCreativeWorks: CreativeWork[] = [
  {
    id: '1',
    type: 'music',
    title: 'AI生成音乐 - 电子风格',
    url: 'https://openmusicarchive.org/track/1',
    createdAt: '2026-03-12 16:00:00'
  }
]

export const rechargePlans = [
  { amount: 50, bonus: 5, popular: false },
  { amount: 100, bonus: 15, popular: true },
  { amount: 200, bonus: 40, popular: false },
  { amount: 500, bonus: 120, popular: true },
  { amount: 1000, bonus: 300, popular: false }
]
