import { Bell, Building2, ChevronDown, CircleHelp, Globe, Mail, ReceiptText } from 'lucide-react'
import { hotel } from '../data/mock'

export default function Topbar({ title }: { title: string }) {
  return (
    <header className="topbar">
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-right">
        <button className="hotel-switch">
          <Building2 size={17} strokeWidth={1.7} className="muted" />
          <span className="hotel-meta">
            <span className="hotel-name">{hotel.name}</span>
            <span className="hotel-id">#{hotel.id} · {hotel.status}</span>
          </span>
          <ChevronDown size={15} className="muted" />
        </button>
        <div className="top-icons">
          <button className="icon-plain" aria-label="Trợ giúp"><CircleHelp size={19} strokeWidth={1.6} /></button>
          <button className="icon-plain" aria-label="Hộp thư"><Mail size={19} strokeWidth={1.6} /></button>
          <button className="icon-plain has-dot" aria-label="Hoá đơn"><ReceiptText size={19} strokeWidth={1.6} /></button>
          <span className="top-divider" />
          <button className="icon-plain" aria-label="Thông báo"><Bell size={19} strokeWidth={1.6} /></button>
          <button className="icon-plain" aria-label="Ngôn ngữ"><Globe size={19} strokeWidth={1.6} /></button>
        </div>
      </div>
    </header>
  )
}
