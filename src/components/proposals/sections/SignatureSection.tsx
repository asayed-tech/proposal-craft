import type { ProposalContent, Proposal } from '@/types/proposal'

interface SignatureSectionProps {
  signatureBlock: ProposalContent['signatureBlock']
  proposal?: Proposal
  mode: 'owner' | 'client'
  onSign?: () => void
}

export function SignatureSection({ signatureBlock, proposal, mode, onSign }: SignatureSectionProps) {
  const isSigned = !!proposal?.signed_at
  const isPaid = proposal?.status === 'paid'

  return (
    <div className="space-y-4">
      <div className="flex items-baseline gap-3 border-b pb-3">
        <span className="text-xs font-medium tabular-nums text-muted-foreground">07</span>
        <h2 className="text-xl font-bold">Signature</h2>
      </div>

      <div className="rounded-xl border p-6">
        <p className="text-sm leading-relaxed text-gray-600">{signatureBlock.agreementText}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {/* Client signature */}
          <div>
            {isSigned && proposal?.signature_data ? (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Client signature</p>
                {proposal.signature_data.startsWith('data:image') ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={proposal.signature_data}
                    alt="Signature"
                    className="h-16 rounded border bg-white object-contain px-2"
                  />
                ) : (
                  <p
                    className="h-16 content-center rounded border bg-white px-4 font-['Caveat',_cursive] text-2xl"
                    style={{ fontFamily: 'cursive' }}
                  >
                    {proposal.signature_data}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Signed on {new Date(proposal.signed_at!).toLocaleDateString()}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Client signature</p>
                <div className="flex h-16 items-center justify-center rounded border border-dashed bg-gray-50">
                  {mode === 'client' && !isPaid ? (
                    <button
                      onClick={onSign}
                      className="text-sm font-medium text-primary underline underline-offset-4"
                    >
                      Click to sign
                    </button>
                  ) : (
                    <span className="text-xs text-muted-foreground">Not yet signed</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Client info */}
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">Client name</p>
              <p className="mt-0.5 font-medium">{signatureBlock.clientName}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="mt-0.5 text-sm">{signatureBlock.clientEmail}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
