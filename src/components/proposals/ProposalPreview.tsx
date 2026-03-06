import type { Proposal } from '@/types/proposal'
import { CoverSection } from './sections/CoverSection'
import { ExecutiveSummarySection } from './sections/ExecutiveSummarySection'
import { ScopeSection } from './sections/ScopeSection'
import { DeliverablesSection } from './sections/DeliverablesSection'
import { TimelineSection } from './sections/TimelineSection'
import { InvestmentSection } from './sections/InvestmentSection'
import { TermsSection } from './sections/TermsSection'
import { SignatureSection } from './sections/SignatureSection'

interface ProposalPreviewProps {
  proposal: Proposal
  mode: 'owner' | 'client'
  onSign?: () => void
}

export function ProposalPreview({ proposal, mode, onSign }: ProposalPreviewProps) {
  const { content } = proposal

  if (!content || !content.cover) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        Proposal content is loading...
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[760px] space-y-10 py-8">
      <CoverSection cover={content.cover} />
      <ExecutiveSummarySection executiveSummary={content.executiveSummary} />
      <ScopeSection scopeOfWork={content.scopeOfWork} />
      <DeliverablesSection deliverables={content.deliverables} />
      <TimelineSection timeline={content.timeline} />
      <InvestmentSection investment={content.investment} />
      <TermsSection termsAndConditions={content.termsAndConditions} />
      <SignatureSection
        signatureBlock={content.signatureBlock}
        proposal={proposal}
        mode={mode}
        onSign={onSign}
      />
    </div>
  )
}
