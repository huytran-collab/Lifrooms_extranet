import { Mail, Plus } from 'lucide-react'

export default function Messages() {
  return (
    <main className="messages">
      <aside className="thread-list">
        <div className="thread-head">
          <span className="kpi-label"><Mail size={14} /> Tin nhắn</span>
          <button className="btn btn-soft sm"><Plus size={14} /> Tạo nhóm</button>
        </div>
      </aside>
      <section className="thread-view">
        <span className="muted-text">Chọn một hội thoại</span>
      </section>
    </main>
  )
}
