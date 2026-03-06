'use client'

import { useState } from 'react'
import { ProposalPreview } from './ProposalPreview'
import { SignatureModal } from '@/components/signature/SignatureModal'
import { Button } from '@/components/ui/button'
import type { Proposal } from '@/types/proposal'

export function PublicProposalView({ proposal: initialProposal }: { proposal: Proposal }) {
  const [proposal, setProposal] = useState(initialProposal)
  const [showSignModal, setShowSignModal] = useState(false)

  const isSigned = proposal.status === 'signed' || proposal.status === 'paid'
  const isPaid = proposal.status === 'paid'

  async function handleSignComplete(signatureData: string) {
    // Save signature
    const res = await fetch('/api/signatures', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: proposal.slug, signatureData }),
    })

    if (!res.ok) {
      alert('Failed to save signature. Please try again.')
      return
    }

    const updatedProposal = await res.json()
    setProposal(updatedProposal)
    setShowSignModal(false)

    // Redirect to Stripe Checkout
    const checkoutRes = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: proposal.slug }),
    })

    if (checkoutRes.ok) {
      const { url } = await checkoutRes.json()
      window.location.href = url
    } else {
      alert('Failed to start payment. Please contact the sender.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header bar */}
      <div className="sticky top-0 z-40 border-b bg-white px-6 py-3">
        <div className="mx-auto flex max-w-[760px] items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Proposal from{' '}
            <span className="font-medium text-foreground">
              {proposal.content?.cover?.preparerBusiness}
            </span>
          </p>

          {isPaid ? (
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              Signed &amp; Paid
            </span>
          ) : isSigned ? (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
              Signed — awaiting payment
            </span>
          ) : (
            <Button size="sm" onClick={() => setShowSignModal(true)}>
              Review &amp; Sign
            </Button>
          )}
        </div>
      </div>

      {/* Proposal content */}
      <div className="px-4 pb-16">
        <ProposalPreview
          proposal={proposal}
          mode="client"
          onSign={() => setShowSignModal(true)}
        />
      </div>

      {/* CTA at bottom */}
      {!isSigned && !isPaid && (
        <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4">
          <div className="mx-auto max-w-[760px] flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Ready to get started?</p>
              <p className="text-xs text-muted-foreground">
                Sign below to accept this proposal
              </p>
            </div>
            <Button onClick={() => setShowSignModal(true)}>
              Sign Proposal
            </Button>
          </div>
        </div>
      )}

      <SignatureModal
        open={showSignModal}
        onClose={() => setShowSignModal(false)}
        onSign={handleSignComplete}
        clientName={proposal.content?.signatureBlock?.clientName || proposal.client_name}
      />
    </div>
  )
}
