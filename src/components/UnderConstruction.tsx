import { Construction } from 'lucide-react'

export default function UnderConstruction({ title }: { title: string }) {
  return (
    <main className="page">
      <div className="construction">
        <Construction size={44} strokeWidth={1.4} />
        <div className="construction-title">{title}</div>
        <div className="construction-sub">Module đang xây dựng</div>
      </div>
    </main>
  )
}
