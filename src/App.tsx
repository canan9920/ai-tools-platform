import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './components/common/MainLayout'
import HomePageSimple from './pages/HomePageSimple'
import ServerPage from './pages/ServerPage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import RechargePage from './pages/RechargePage'
import AIChatPage from './pages/AIChatPage'
import AIImagePage from './pages/AIImagePage'
import AITextPage from './pages/AITextPage'
import AIVideoPage from './pages/AIVideoPage'
import AIAudioPage from './pages/AIAudioPage'
import AICodePage from './pages/AICodePage'
import AIDataPage from './pages/AIDataPage'
import AIOfficePage from './pages/AIOfficePage'
import AICreativePage from './pages/AICreativePage'
import ProfilePage from './pages/PersonalCenter/ProfilePage'
import AccountPage from './pages/PersonalCenter/AccountPage'
import SettingsPage from './pages/PersonalCenter/SettingsPage'

function App() {
  console.log('App组件渲染中...')
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePageSimple />} />
          <Route path="server" element={<ServerPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="recharge" element={<RechargePage />} />
          <Route path="ai-chat" element={<AIChatPage />} />
          <Route path="ai-image" element={<AIImagePage />} />
          <Route path="ai-text" element={<AITextPage />} />
          <Route path="ai-video" element={<AIVideoPage />} />
          <Route path="ai-audio" element={<AIAudioPage />} />
          <Route path="ai-code" element={<AICodePage />} />
          <Route path="ai-data" element={<AIDataPage />} />
          <Route path="ai-office" element={<AIOfficePage />} />
          <Route path="ai-creative" element={<AICreativePage />} />
          <Route path="personal-center">
            <Route path="profile" element={<ProfilePage />} />
            <Route path="account" element={<AccountPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
