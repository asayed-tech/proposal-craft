import type { ProposalContent } from '@/types/proposal'

export function ExecutiveSummarySection({
  executiveSummary,
}: {
  executiveSummary: ProposalContent['executiveSummary']
}) {
  const paragraphs = executiveSummary.body.split('\n\n').filter(Boolean)

  return (
    <div className="space-y-4">
      <SectionHeader number="01" title="Executive Summary" />
      <div className="space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="leading-relaxed text-gray-700">
            {p}
          </p>
        ))}
      </div>
    </div>
  )
}

export function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3 border-b pb-3">
      <span className="text-xs font-medium tabular-nums text-muted-foreground">{number}</span>
      <h2 className="text-xl font-bold">{title}</h2>
    </div>
  )
}
