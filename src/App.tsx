import { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import UnderConstruction from './components/UnderConstruction'
import { navItems } from './nav'
import Overview from './pages/Overview'
import CalendarPricing from './pages/CalendarPricing'
import Performance from './pages/Performance'
import Reviews from './pages/Reviews'
import Messages from './pages/Messages'

export default function App() {
  const [collapsed, setCollapsed] = useState(false)
  const { pathname } = useLocation()
  const title = navItems.find((n) => n.path === pathname)?.label ?? ''

  return (
    <div className={`app ${collapsed ? 'is-collapsed' : ''}`}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className="main">
        <Topbar title={title} />
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/lich-gia" element={<CalendarPricing />} />
          <Route path="/khach-san" element={<UnderConstruction title="Khách sạn" />} />
          <Route path="/hieu-suat" element={<Performance />} />
          <Route path="/danh-gia" element={<Reviews />} />
          <Route path="/dich-vu-khac" element={<UnderConstruction title="Dịch vụ khác" />} />
          <Route path="/tai-chinh" element={<UnderConstruction title="Tài chính" />} />
          <Route path="/tin-nhan" element={<Messages />} />
          <Route path="/yeu-cau-gia" element={<UnderConstruction title="Yêu cầu giá" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}
