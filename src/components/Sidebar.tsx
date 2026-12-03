import { ChevronDown, Menu } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import LogoMark from './LogoMark'
import { currentUser } from '../data/mock'
import { navItems } from '../nav'

type Props = { collapsed: boolean; onToggle: () => void }

export default function Sidebar({ collapsed, onToggle }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <button className="icon-plain" onClick={onToggle} aria-label="Thu gọn menu">
          <Menu size={20} />
        </button>
        {!collapsed && (
          <span className="brand">
            <LogoMark size={24} /> Extranet
          </span>
        )}
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            title={collapsed ? label : undefined}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={17} strokeWidth={1.8} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {!collapsed && (
        <div className="sidebar-foot">
          <div className="plan">
            <div className="plan-label">Gói dịch vụ</div>
            <div className="plan-value">{currentUser.plan}</div>
          </div>
          <button className="user-row">
            <span className="avatar">{currentUser.initials}</span>
            <span className="user-meta">
              <span className="user-name">{currentUser.name}</span>
              <span className="user-role">{currentUser.role}</span>
            </span>
            <ChevronDown size={15} className="user-chev" />
          </button>
        </div>
      )}
    </aside>
  )
}
