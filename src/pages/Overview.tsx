import { ArrowRight, ListChecks } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, type TooltipContentProps,
} from 'recharts'
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent'
import { Card, Delta } from '../components/ui'
import { animateCharts } from '../format'
import { bookingSources, overviewKpis, pendingTasks, revparTrend, weeklyOcc } from '../data/mock'

const vnd = (v: number) => `${v.toLocaleString('vi-VN')} đ`
const millions = (v: number) => `đ${Math.round(v / 1_000_000)}tr`
const axis = { fontSize: 11, fill: '#8a8f8b' }
const GREEN = '#1d3d30'

function RevparTooltip({ active, payload, label }: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) return null
  const row = payload[0].payload as (typeof revparTrend)[number]
  return (
    <div className="chart-tip">
      <div className="chart-tip-title">{label}</div>
      <div className="chart-tip-row"><span>RevPAR KS</span><b>{vnd(row.hotel)}</b></div>
      <div className="chart-tip-row"><span>RevPAR cụm</span><b>{vnd(row.cluster)}</b></div>
    </div>
  )
}

export default function Overview() {
  return (
    <main className="page">
      <Link to="/yeu-cau-gia" className="pending-banner">
        <span className="pending-count">{pendingTasks}</span>
        <span className="pending-label"><ListChecks size={15} /> Cần xử lý</span>
        <span className="pending-desc">{pendingTasks} việc đang chờ duyệt/xử lý</span>
        <span className="pending-cta">Xem &amp; xử lý <ArrowRight size={14} /></span>
        <span className="pending-dot" />
      </Link>

      <div className="section-head">
        <h2>Chỉ số tháng này</h2>
        <Link to="/hieu-suat" className="link-accent">Xem Hiệu suất kinh doanh <ArrowRight size={14} /></Link>
      </div>

      <div className="grid-4">
        {overviewKpis.map((k) => (
          <div className="kpi" key={k.label}>
            <div className="kpi-top"><span className="kpi-label">{k.label}</span><span className="pill">MTD</span></div>
            <div className="kpi-value">{k.value}</div>
            <div className="kpi-foot">LM {k.lastMonth} {k.change !== undefined && <Delta value={k.change} />}</div>
          </div>
        ))}
      </div>

      <Card title="RevPAR — 6 tháng gần nhất" sub="Khách sạn so với trung bình cụm" className="mt">
        <div style={{ height: 260 }}>
          <ResponsiveContainer>
            <LineChart data={revparTrend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#ecebe6" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={axis} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 25_000_000]} ticks={[0, 6e6, 12e6, 18e6, 24e6]} tickFormatter={millions} tick={axis} axisLine={false} tickLine={false} width={48} />
              <Tooltip content={RevparTooltip} cursor={{ stroke: '#c9c9c4' }} />
              <Line isAnimationActive={animateCharts} type="monotone" dataKey="hotel" stroke={GREEN} strokeWidth={2.2} dot={{ r: 4, fill: '#fff', strokeWidth: 2 }} activeDot={{ r: 4, fill: GREEN }} />
              <Line isAnimationActive={animateCharts} type="monotone" dataKey="cluster" stroke="#9a9d99" strokeWidth={1.5} strokeDasharray="5 4" dot={false} activeDot={{ r: 3, fill: '#9a9d99' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid-2 mt">
        <Card title="Nguồn đặt phòng" sub="MTD · tỉ lệ doanh thu theo kênh">
          <div className="donut-row">
            <div style={{ width: 210, height: 210 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie isAnimationActive={animateCharts} data={bookingSources} dataKey="value" nameKey="name" innerRadius={62} outerRadius={98} startAngle={90} endAngle={-270} stroke="#fff" strokeWidth={3}>
                    {bookingSources.map((s) => <Cell key={s.name} fill={s.color} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="legend">
              {bookingSources.map((s) => (
                <li key={s.name}>
                  <span className="legend-dot" style={{ background: s.color }} />
                  <span className="legend-name">{s.name}</span>
                  <span className="legend-value">{s.value.toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card title="OCC% theo tuần — 4 tuần gần nhất" sub="Công suất phòng theo tuần">
          <div style={{ height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={weeklyOcc} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#ecebe6" strokeDasharray="3 3" />
                <XAxis dataKey="week" tick={axis} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(v) => `${v}%`} tick={axis} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => [`${v}%`, 'OCC']} cursor={{ fill: 'rgba(0,0,0,.03)' }} />
                <Bar isAnimationActive={animateCharts} dataKey="occ" fill={GREEN} radius={[3, 3, 0, 0]} maxBarSize={170} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </main>
  )
}
