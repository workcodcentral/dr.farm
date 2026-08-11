import { marqueeItems } from '../data'

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems]
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {doubled.map((item, i) => <span key={i}>{item}</span>)}
      </div>
    </div>
  )
}
