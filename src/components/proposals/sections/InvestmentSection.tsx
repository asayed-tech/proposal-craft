import { SectionHeader } from './ExecutiveSummarySection'
import type { ProposalContent } from '@/types/proposal'

export function InvestmentSection({ investment }: { investment: ProposalContent['investment'] }) {
  return (
    <div className="space-y-4">
      <SectionHeader number="05" title="Investment" />
      <div className="overflow-hidden rounded-xl border">
        <div className="grid grid-cols-2 divide-x bg-gray-50">
          <div className="p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Total investment
            </p>
            <p className="mt-2 text-3xl font-bold">{investment.totalAmount}</p>
            <p className="mt-1 text-xs text-muted-foreground">{investment.currency}</p>
          </div>
          <div className="p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Deposit required
            </p>
            <p className="mt-2 text-xl font-semibold text-gray-700">{investment.depositRequired}</p>
          </div>
        </div>
        <div className="border-t p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Payment terms
          </p>
          <p className="mt-2 text-sm text-gray-700">{investment.paymentTerms}</p>
        </div>
      </div>
    </div>
  )
}
