import { useId } from 'react'

const ARROW = 'M240 545 L594 450 L514 798 L424 640 Z'

/** Lifrooms mark (house + navigation arrow). Drawn in currentColor, transparent background. */
export default function LogoMark({ size = 24, className }: { size?: number; className?: string }) {
  const maskId = useId()
  return (
    <svg width={size} height={size} viewBox="215 225 600 600" className={className} aria-hidden="true">
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
        <rect width="1024" height="1024" fill="#fff" />
        <path d={ARROW} fill="#000" stroke="#000" strokeWidth="72" strokeLinejoin="round" />
      </mask>
      <path
        d="M431 560 V398 Q431 380 446 368 L585 262 Q600 250 615 262 L762 375 Q776 386 776 404 V630 Q776 667 739 667 H500"
        fill="none" stroke="currentColor" strokeWidth="42" strokeLinejoin="round" mask={`url(#${maskId})`}
      />
      <path d={ARROW} fill="currentColor" stroke="currentColor" strokeWidth="30" strokeLinejoin="round" />
    </svg>
  )
}
