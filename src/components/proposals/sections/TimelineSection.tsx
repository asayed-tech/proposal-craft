import { SectionHeader } from './ExecutiveSummarySection'
import type { ProposalContent } from '@/types/proposal'

export function TimelineSection({ timeline }: { timeline: ProposalContent['timeline'] }) {
  return (
    <div className="space-y-4">
      <SectionHeader number="04" title="Timeline" />
      <div className="relative space-y-0">
        {timeline.phases.map((phase, i) => (
          <div key={i} className="flex gap-4">
            {/* Line + dot */}
            <div className="flex flex-col items-center">
              <div className="mt-1.5 h-3 w-3 rounded-full border-2 border-gray-900 bg-white" />
              {i < timeline.phases.length - 1 && (
                <div className="w-px flex-1 bg-gray-200" style={{ minHeight: '2rem' }} />
              )}
            </div>
            {/* Content */}
            <div className={`pb-6 ${i === timeline.phases.length - 1 ? 'pb-0' : ''}`}>
              <div className="flex items-baseline gap-2">
                <h3 className="font-semibold">{phase.phase}</h3>
                <span className="text-xs text-muted-foreground">({phase.duration})</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">{phase.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-md bg-gray-50 px-4 py-3 text-sm">
        <span className="font-medium">Total estimated duration:</span>{' '}
        <span className="text-gray-700">{timeline.totalDuration}</span>
      </div>
    </div>
  )
}
