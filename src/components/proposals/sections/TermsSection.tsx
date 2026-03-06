import { SectionHeader } from './ExecutiveSummarySection'
import type { ProposalContent } from '@/types/proposal'

export function TermsSection({
  termsAndConditions,
}: {
  termsAndConditions: ProposalContent['termsAndConditions']
}) {
  const paragraphs = termsAndConditions.body.split('\n\n').filter(Boolean)

  return (
    <div className="space-y-4">
      <SectionHeader number="06" title="Terms &amp; Conditions" />
      <div className="space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed text-gray-600">
            {p}
          </p>
        ))}
      </div>
    </div>
  )
}
