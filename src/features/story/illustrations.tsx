import type { SVGProps } from 'react'

function Svg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      {...props}
    />
  )
}

export function FlowerMark(props: SVGProps<SVGSVGElement>) {
  return (
    <Svg {...props}>
      <circle cx="32" cy="32" r="10" fill="#d8c8e6" />
      <path
        d="M32 8c4 8 4 14 0 18-4-4-4-10 0-18Z"
        fill="#b8a3d0"
      />
      <path d="M32 56c-4-8-4-14 0-18 4 4 4 10 0 18Z" fill="#b8a3d0" />
      <path d="M8 32c8-4 14-4 18 0-4 4-10 4-18 0Z" fill="#c5d9e6" />
      <path d="M56 32c-8 4-14 4-18 0 4-4 10-4 18 0Z" fill="#c5d9e6" />
      <circle cx="32" cy="32" r="4.5" fill="#f7f1e6" />
    </Svg>
  )
}

export function RouteMark(props: SVGProps<SVGSVGElement>) {
  return (
    <Svg {...props}>
      <path
        d="M12 46c8-14 12-14 20-6s12 6 20-8"
        stroke="#7d6b9a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="46" r="4" fill="#7d6b9a" />
      <circle cx="52" cy="32" r="5" fill="#c4a484" />
    </Svg>
  )
}

export function CarMark(props: SVGProps<SVGSVGElement>) {
  return (
    <Svg {...props}>
      <rect x="10" y="28" width="44" height="16" rx="6" fill="#d4c4e4" />
      <path d="M18 28 24 18h16l6 10" fill="#c5d9e6" />
      <circle cx="20" cy="46" r="5" fill="#3d3450" />
      <circle cx="44" cy="46" r="5" fill="#3d3450" />
    </Svg>
  )
}

export function ShopMark(props: SVGProps<SVGSVGElement>) {
  return (
    <Svg {...props}>
      <path d="M10 28 32 12l22 16v24H10V28Z" fill="#e8e0f0" />
      <rect x="26" y="34" width="12" height="18" rx="2" fill="#7d6b9a" />
      <circle cx="22" cy="24" r="4" fill="#c4a484" />
      <circle cx="42" cy="26" r="3.5" fill="#b8a3d0" />
    </Svg>
  )
}

export function CinemaMark(props: SVGProps<SVGSVGElement>) {
  return (
    <Svg {...props}>
      <rect x="8" y="16" width="48" height="32" rx="6" fill="#d9d4e6" />
      <path d="M16 24h32v16H16z" fill="#5f4e7a" />
      <circle cx="20" cy="20" r="2" fill="#c4a484" />
      <circle cx="44" cy="20" r="2" fill="#c4a484" />
    </Svg>
  )
}
