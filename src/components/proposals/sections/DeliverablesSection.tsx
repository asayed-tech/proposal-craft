import { CheckCircle2 } from 'lucide-react'
import { SectionHeader } from './ExecutiveSummarySection'
import type { ProposalContent } from '@/types/proposal'

export function DeliverablesSection({
  deliverables,
}: {
  deliverables: ProposalContent['deliverables']
}) {
  return (
    <div className="space-y-4">
      <SectionHeader number="03" title="Deliverables" />
      <ul className="grid gap-2 sm:grid-cols-2">
        {deliverables.items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
