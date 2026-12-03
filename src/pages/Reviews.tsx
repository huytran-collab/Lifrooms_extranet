import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Badge, Card } from '../components/ui'
import { animateCharts } from '../format'
import { bookingsVsScore, reviewCategories, reviewScore } from '../data/mock'

const axis = { fontSize: 11, fill: '#8a8f8b' }
const sample = <Badge>Số liệu mẫu · đang được cập nhật</Badge>

export default function Reviews() {
  return (
    <main className="page">
      <div className="grid-2">
        <Card>
          <div className="card-head">
            <span className="kpi-label">Điểm đánh giá tổng</span>
            {sample}
          </div>
          <div className="score-row">
            <span className="score-big">{reviewScore.score}</span>
            <span className="score-meta">trên 10 · {reviewScore.count} lượt đánh giá</span>
            <Badge tone="dark">{reviewScore.label}</Badge>
          </div>
          <div className="score-bars">
            {reviewCategories.map((c) => (
              <div className="score-bar" key={c.name}>
                <span>{c.name}</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${c.score * 10}%` }} /></div>
                <b>{c.score}</b>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Số lượng booking so với điểm đánh giá" sub="6 tháng gần nhất · tương quan NOB và điểm review trung bình" action={sample}>
          <div style={{ height: 300 }}>
            <ResponsiveContainer>
              <ComposedChart data={bookingsVsScore} margin={{ top: 10, right: 0, left: -12, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#ecebe6" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={axis} axisLine={false} tickLine={false} />
                <YAxis yAxisId="nob" domain={[0, 80]} ticks={[0, 20, 40, 60, 80]} tick={axis} axisLine={false} tickLine={false} />
                <YAxis yAxisId="score" orientation="right" domain={[0, 10]} ticks={[0, 3, 6, 10]} tick={axis} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                <Bar isAnimationActive={animateCharts} yAxisId="nob" dataKey="nob" name="Số lượng booking (NOB)" fill="#3d7a5e" radius={[3, 3, 0, 0]} maxBarSize={32} />
                <Line isAnimationActive={animateCharts} yAxisId="score" dataKey="score" name="Điểm đánh giá trung bình" stroke="#b08a2e" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </main>
  )
}
