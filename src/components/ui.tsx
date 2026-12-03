import { ChevronLeft, ChevronRight, Triangle } from 'lucide-react'
import type { ReactNode } from 'react'
import { monthLabel } from '../format'

export function Card({ title, sub, action, className = '', children }: {
  title?: string; sub?: string; action?: ReactNode; className?: string; children?: ReactNode
}) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <div className="card-head">
          <div>
            {title && <div className="card-title">{title}</div>}
            {sub && <div className="card-sub">{sub}</div>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Delta({ value }: { value: number }) {
  const up = value >= 0
  return (
    <span className={`delta ${up ? 'up' : 'down'}`}>
      <Triangle size={9} fill="currentColor" strokeWidth={0} className={up ? '' : 'flip'} />
      {Math.abs(value).toFixed(1)}%
    </span>
  )
}

export function Badge({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'dark' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}


export function MonthPicker({ value, onChange, icon }: { value: Date; onChange: (d: Date) => void; icon?: ReactNode }) {
  const shift = (n: number) => onChange(new Date(value.getFullYear(), value.getMonth() + n, 1))
  return (
    <div className="month-picker">
      {icon}
      <button className="icon-plain sm" onClick={() => shift(-1)} aria-label="Tháng trước"><ChevronLeft size={15} /></button>
      <span className="month-label">{monthLabel(value)}</span>
      <button className="icon-plain sm" onClick={() => shift(1)} aria-label="Tháng sau"><ChevronRight size={15} /></button>
    </div>
  )
}

