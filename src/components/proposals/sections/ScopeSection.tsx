import { SectionHeader } from './ExecutiveSummarySection'
import type { ProposalContent } from '@/types/proposal'

export function ScopeSection({ scopeOfWork }: { scopeOfWork: ProposalContent['scopeOfWork'] }) {
  return (
    <div className="space-y-4">
      <SectionHeader number="02" title="Scope of Work" />
      <div className="space-y-4">
        {scopeOfWork.items.map((item, i) => (
          <div key={i} className="rounded-lg border bg-gray-50 p-5">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
