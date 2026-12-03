export const monthLabel = (d: Date) => `Tháng ${d.getMonth() + 1} ${d.getFullYear()}`

/** Charts skip their entry animation when the user prefers reduced motion. */
export const animateCharts = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
