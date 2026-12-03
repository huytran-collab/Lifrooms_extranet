import { CalendarDays, ChevronsUpDown, Plus } from 'lucide-react'
import { useState } from 'react'
import { Card, MonthPicker } from '../components/ui'
import { monthLabel } from '../format'
import { roomTypes } from '../data/mock'

export default function CalendarPricing() {
  const [month, setMonth] = useState(() => new Date(2026, 11, 1))
  const [roomType, setRoomType] = useState(roomTypes[0])

  return (
    <main className="page">
      <div className="toolbar">
        <MonthPicker value={month} onChange={setMonth} icon={<CalendarDays size={16} className="muted" />} />
        <label className="select">
          <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
            {roomTypes.map((r) => <option key={r}>{r}</option>)}
          </select>
          <ChevronsUpDown size={14} />
        </label>
        <button className="btn btn-navy"><Plus size={15} /> Thêm hạng phòng</button>
      </div>

      <Card className="empty-card">
        <div className="empty">
          <CalendarDays size={34} strokeWidth={1.5} />
          <div className="empty-title">Chưa có giá cho khách sạn này</div>
          <div className="empty-sub">Giá sẽ hiển thị tại đây sau khi được nhập cho {monthLabel(month).toLowerCase()}</div>
        </div>
      </Card>

      <Card title="Yêu cầu chính sách giá" className="mt">
        <p className="muted-text">Khách sạn chưa gửi yêu cầu nào.</p>
      </Card>
    </main>
  )
}
