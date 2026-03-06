import type { ProposalContent } from '@/types/proposal'

export function CoverSection({ cover }: { cover: ProposalContent['cover'] }) {
  return (
    <div className="flex min-h-[420px] flex-col items-start justify-between rounded-xl bg-gray-900 p-10 text-white print:rounded-none">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-gray-400">
          PROPOSAL
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight">{cover.projectTitle}</h1>
      </div>

      <div className="w-full">
        <div className="mb-8 h-px bg-gray-700" />
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500">Prepared for</p>
            <p className="mt-1 text-lg font-semibold">{cover.clientName}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500">Prepared by</p>
            <p className="mt-1 text-lg font-semibold">{cover.preparerBusiness}</p>
            <p className="text-sm text-gray-400">{cover.preparerName}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500">Date</p>
            <p className="mt-1 font-medium">{cover.date}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
