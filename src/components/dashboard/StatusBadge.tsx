import { Badge } from '@/components/ui/badge'
import type { ProposalStatus } from '@/types/proposal'

const statusConfig: Record<ProposalStatus, { label: string; className: string }> = {
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100' },
  sent: { label: 'Sent', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
  signed: { label: 'Signed', className: 'bg-amber-100 text-amber-700 hover:bg-amber-100' },
  paid: { label: 'Paid', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
}

export function StatusBadge({ status }: { status: ProposalStatus }) {
  const config = statusConfig[status]
  return (
    <Badge variant="secondary" className={config.className}>
      {config.label}
    </Badge>
  )
}
