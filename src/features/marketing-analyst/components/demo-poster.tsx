import { ClipboardCheck, Package, Smartphone, Tag, Truck } from 'lucide-react'
import type { ResearchVideo } from '../types/analysis.types'

function Product({ video }: { video: ResearchVideo }) {
  const { format, tags } = video
  if (tags.includes('#fashion') && format.en === 'Outfit styling') {
    return (
      <>
        <path
          d="M41 33a5 5 0 1 1 6 5l-2 1v6M45 45 16 60h58Z"
          fill="none"
          stroke="#52473e"
          strokeWidth="2"
        />
        <path d="M32 44 16 51 5 71l16 8 4-8-2 42q22 4 44 0l-2-42 4 8 16-8-11-20-16-7q-13 14-26 0" />
        <path
          d="M32 44q13 22 26 0M25 71l2-13m38 13-2-13M23 108q22 4 44 0"
          fill="none"
          stroke="white"
          strokeOpacity=".5"
          strokeWidth="1.5"
        />
        <path d="M48 68h12v11l-6 3-6-3Z" fill="white" fillOpacity=".55" />
      </>
    )
  }
  if (tags.includes('#beauty') && !format.en.includes('Price')) {
    return (
      <>
        <rect x="34" y="31" width="22" height="31" rx="4" fill="#443e3b" />
        <rect x="23" y="55" width="44" height="64" rx="10" />
        <path fill="#fffaf3" d="M23 70h44v35H23Z" />
        <circle cx="45" cy="83" r="7" />
        <path d="M34 97h22" stroke="currentColor" strokeWidth="2" />
      </>
    )
  }
  if (tags.includes('#food') && !/price|delivery/i.test(format.en)) {
    return (
      <>
        <path d="M16 37h58l-4 12 4 66H16l4-66Z" />
        <path d="M18 44h54M18 109h54" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
        <circle cx="45" cy="77" r="22" fill="#fff7e6" />
        <path d="M31 78q18-1 24-15 4 26-20 27Zm7 11 20-15-1 17Z" />
      </>
    )
  }
  const Icon = /price|pack[s]$/i.test(format.en)
    ? Tag
    : format.en.includes('Stock')
      ? ClipboardCheck
      : format.en.includes('Delivery')
        ? Truck
        : tags.includes('#electronics')
          ? Smartphone
          : Package
  return <Icon x="16" y="46" size="58" strokeWidth={1.6} fill="#fffaf3" />
}

const palettes = [
  'bg-[#e4e8ef] text-[#435875]',
  'bg-[#e1eae6] text-[#376459]',
  'bg-[#f5e8df] text-[#975239]',
  'bg-[#eee6dd] text-[#745337]',
]

export function DemoPoster({ video }: { video: ResearchVideo }) {
  const index = Number(video.id.slice(1)) || 1
  return (
    <svg
      viewBox="0 0 90 160"
      fill="currentColor"
      className={'absolute inset-0 size-full ' + palettes[(index - 1) % palettes.length]}
    >
      <path d="M0 116h90v44H0z" opacity=".08" />
      <ellipse cx="45" cy="119" rx="32" ry="3" opacity=".14" />
      <Product video={video} />
    </svg>
  )
}
