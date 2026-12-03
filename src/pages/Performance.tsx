import { useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Badge, Card, Delta, MonthPicker } from '../components/ui'
import { animateCharts } from '../format'
import { channelShare, channelTotal, dailyRevenue, performanceKpis, periodComparisons } from '../data/mock'

const GREEN = '#1d3d30'

export default function Performance() {
  const [month, setMonth] = useState(() => new Date(2026, 11, 1))
  const [mode, setMode] = useState<'MTD' | 'TM'>('MTD')

  return (
    <main className="page">
      <div className="toolbar between">
        <MonthPicker value={month} onChange={setMonth} />
        <div className="segmented">
          {(['MTD', 'TM'] as const).map((m) => (
            <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{m}</button>
          ))}
        </div>
      </div>

      <div className="grid-5">
        {performanceKpis.map((k) => (
          <div className="kpi" key={k.label}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid-4 mt-sm">
        {periodComparisons.map((k) => (
          <div className="kpi" key={k.label}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value">{k.value}</div>
            {k.change !== undefined && <div className="kpi-foot"><Delta value={k.change} /></div>}
          </div>
        ))}
      </div>

      <Card className="mt progress-card">
        <div className="card-head">
          <span className="kpi-label">Tiến độ doanh thu · tháng này</span>
          <Badge>Đang được cập nhật</Badge>
        </div>
        <div className="progress-row">
          <span className="progress-big">Đang được cập nhật</span>
          <div className="progress-track"><div className="progress-fill shimmer" /></div>
        </div>
      </Card>

      <div className="grid-perf mt">
        <Card title="Doanh thu theo ngày" sub={`NET GMV · ${mode}`}>
          <div style={{ height: 220 }}>
            <ResponsiveContainer>
              <AreaChart data={dailyRevenue} margin={{ top: 10, right: 8, left: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={GREEN} stopOpacity={0.12} />
                    <stop offset="100%" stopColor={GREEN} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#ecebe6" strokeDasharray="3 3" />
                <XAxis dataKey="day" interval="preserveStartEnd" padding={{ left: 4, right: 4 }} tick={{ fontSize: 11, fill: '#8a8f8b' }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip formatter={(v) => [`${Number(v).toLocaleString('vi-VN')} đ`, 'NET GMV']} />
                <Area isAnimationActive={animateCharts} type="linear" dataKey="value" stroke={GREEN} strokeWidth={2} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Kênh đặt phòng" sub="Tỉ lệ NET GMV">
          <div className="channel-list">
            {channelShare.map((c, i) => (
              <div className="channel" key={c.name}>
                <span className="channel-name">{c.name}</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${c.share}%`, opacity: i === 0 ? 1 : 0.75 }} /></div>
                <span className="channel-value">{c.share}%</span>
              </div>
            ))}
          </div>
          <div className="channel-total">
            <span className="kpi-label">Tổng cộng · Tất cả kênh</span>
            <b>{channelTotal}</b>
          </div>
        </Card>
      </div>
    </main>
  )
}
