// Sample data used until the API is connected.

export const hotel = {
  name: '9Trip Stay',
  id: '5c0c81b3-b59a-4173-8fc0-f14cec00f4af',
  status: 'live',
}

export const currentUser = { name: 'Huy', initials: 'HU', role: 'super admin', plan: 'Standard' }

export const pendingTasks = 3

export type Kpi = { label: string; value: string; lastMonth?: string; change?: number }

export const overviewKpis: Kpi[] = [
  { label: 'Net GMV', value: '14.443.528 đ', lastMonth: '16.332.892 đ', change: -11.6 },
  { label: 'RevPAR', value: '962.902 đ', lastMonth: '1.088.859 đ', change: -11.6 },
  { label: 'ADR', value: '1.604.836 đ', lastMonth: '1.166.635 đ', change: 37.6 },
  { label: 'OCC%', value: '30,0%', lastMonth: '46,7%', change: -35.7 },
]

export const revparTrend = [
  { month: 'T7/2026', hotel: 23_400_000, cluster: 4_100_000 },
  { month: 'T8/2026', hotel: 24_100_000, cluster: 4_000_000 },
  { month: 'T9/2026', hotel: 19_888_006, cluster: 3_986_312 },
  { month: 'T10/2026', hotel: 22_500_000, cluster: 4_400_000 },
  { month: 'T11/2026', hotel: 20_600_000, cluster: 4_500_000 },
  { month: 'T12/2026', hotel: 962_902, cluster: 900_000 },
]

export const bookingSources = [
  { name: 'Agoda', value: 72.9, color: '#d23a68' },
  { name: 'Expedia', value: 27.1, color: '#f2c94c' },
]

export const weeklyOcc = [
  { week: '05/11', occ: 50 },
  { week: '12/11', occ: 57 },
  { week: '19/11', occ: 39 },
  { week: '26/11', occ: 39 },
]

export const performanceKpis: Kpi[] = [
  { label: 'Doanh thu', value: '19.516.099 đ' },
  { label: 'Doanh thu ròng', value: '14.443.528 đ' },
  { label: 'RevPAR', value: '962.902 đ' },
  { label: 'ADR', value: '1.604.836 đ' },
  { label: 'OCC%', value: '30,0%' },
]

export const periodComparisons: Kpi[] = [
  { label: 'MoM', value: '14.443.528 đ', change: -11.6 },
  { label: 'WoW', value: '58.973.147 đ', change: -5.0 },
  { label: 'DoD', value: '8.874.009 đ', change: 59.3 },
  { label: 'YoY', value: '14.443.528 đ', change: -44.0 },
]

export const dailyRevenue = [
  { day: '01/12', value: 5_569_519 },
  { day: '02/12', value: 8_874_009 },
]

export const channelShare = [
  { name: 'Agoda', share: 73 },
  { name: 'Expedia', share: 27 },
]
export const channelTotal = '14.443.528 đ'

export const reviewScore = { score: 8.7, count: 214, label: 'Rất tốt' }

export const reviewCategories = [
  { name: 'Sạch sẽ', score: 9.1 },
  { name: 'Vị trí', score: 8.9 },
  { name: 'Nhân viên', score: 8.6 },
  { name: 'Tiện nghi', score: 8.2 },
  { name: 'Đáng giá tiền', score: 8.5 },
]

export const bookingsVsScore = [
  { month: 'T4', nob: 38, score: 8.1 },
  { month: 'T5', nob: 45, score: 8.2 },
  { month: 'T6', nob: 52, score: 8.3 },
  { month: 'T7', nob: 49, score: 8.4 },
  { month: 'T8', nob: 58, score: 8.4 },
  { month: 'T9', nob: 61, score: 8.5 },
]

export const roomTypes = ['Tất cả hạng phòng', 'Standard Double', 'Deluxe Twin', 'Family Suite']
