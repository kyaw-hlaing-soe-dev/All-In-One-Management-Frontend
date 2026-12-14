// Code 39, narrow:wide ratio 1:3. Each mask describes nine alternating bars and spaces.
const SYMBOLS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%*'
const MASKS = [
  0x034, 0x121, 0x061, 0x160, 0x031, 0x130, 0x070, 0x025, 0x124, 0x064, 0x109, 0x049, 0x148, 0x019,
  0x118, 0x058, 0x00d, 0x10c, 0x04c, 0x01c, 0x103, 0x043, 0x142, 0x013, 0x112, 0x052, 0x007, 0x106,
  0x046, 0x016, 0x181, 0x0c1, 0x1c0, 0x091, 0x190, 0x0d0, 0x085, 0x184, 0x0c4, 0x0a8, 0x0a2, 0x08a,
  0x02a, 0x094,
]
export function Barcode({ code }: { code: string }) {
  let x = 10
  const bars = [...('*' + code + '*')].flatMap((symbol) => {
    const mask = MASKS[SYMBOLS.indexOf(symbol)]
    const line = Array.from({ length: 9 }, (_, i) => {
      const width = mask & (256 >> i) ? 3 : 1
      const start = x
      x += width
      return i % 2 === 0 ? <rect key={start} x={start} width={width} height="42" /> : null
    })
    x++
    return line
  })
  return (
    <figure className="text-center">
      <svg
        role="img"
        aria-label={code}
        className="mx-auto w-full max-w-sm fill-current"
        viewBox={`0 0 ${x + 10} 42`}
        shapeRendering="crispEdges"
      >
        {bars}
      </svg>
      <figcaption className="font-mono">{code}</figcaption>
    </figure>
  )
}
