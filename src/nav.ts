import {
  Building2, CalendarDays, ChartNoAxesColumn, ClipboardCheck, LayoutGrid,
  Mail, Megaphone, Star, Wallet, type LucideIcon,
} from 'lucide-react'

export type NavItem = { path: string; label: string; icon: LucideIcon }

export const navItems: NavItem[] = [
  { path: '/', label: 'Tổng quan', icon: LayoutGrid },
  { path: '/lich-gia', label: 'Lịch & Giá', icon: CalendarDays },
  { path: '/khach-san', label: 'Khách sạn', icon: Building2 },
  { path: '/hieu-suat', label: 'Hiệu suất kinh doanh', icon: ChartNoAxesColumn },
  { path: '/danh-gia', label: 'Xếp hạng & Đánh giá', icon: Star },
  { path: '/dich-vu-khac', label: 'Dịch vụ khác', icon: Megaphone },
  { path: '/tai-chinh', label: 'Tài chính', icon: Wallet },
  { path: '/tin-nhan', label: 'Tin nhắn', icon: Mail },
  { path: '/yeu-cau-gia', label: 'Yêu cầu giá', icon: ClipboardCheck },
]
