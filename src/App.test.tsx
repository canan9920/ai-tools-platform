import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './components/common/MainLayout'
import HomePageSimple from './pages/HomePageSimple'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePageSimple />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
