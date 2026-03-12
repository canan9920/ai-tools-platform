import React from 'react'
import { Outlet } from 'react-router-dom'
import NavigationSimple from './NavigationSimple'

const MainLayout: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <NavigationSimple />
      <main style={{ paddingTop: '80px', paddingBottom: '32px', padding: '80px 20px 32px 20px' }}>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
