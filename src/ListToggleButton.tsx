import { ChevronDown, ChevronUp } from 'lucide-react'

export function ListToggleButton({ expanded, remaining, unit, onToggle }: { expanded: boolean; remaining: number; unit: string; onToggle: () => void }) {
  return <div className="list-toggle-wrap">
    <button type="button" className="button secondary list-toggle-btn" aria-expanded={expanded} onClick={onToggle}>
      {expanded ? <>收起部分{unit} <ChevronUp size={16} aria-hidden="true" /></> : <>展开其余 {remaining} {unit} <ChevronDown size={16} aria-hidden="true" /></>}
    </button>
  </div>
}
