'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Copy, ExternalLink, Send, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProposalPreview } from './ProposalPreview'
import { StatusBadge } from '@/components/dashboard/StatusBadge'
import type { Proposal } from '@/types/proposal'

export function ProposalOwnerView({ proposal: initialProposal }: { proposal: Proposal }) {
  const [proposal, setProposal] = useState(initialProposal)
  const [sending, setSending] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)

  const publicUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/p/${proposal.slug}`

  async function handleSend() {
    setSending(true)
    const res = await fetch(`/api/proposals/${proposal.id}/send`, { method: 'POST' })
    if (res.ok) {
      const updated = await res.json()
      setProposal(updated)
    }
    setSending(false)
  }

  async function copyLink() {
    await navigator.clipboard.writeText(publicUrl)
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2000)
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-xl font-bold">{proposal.title}</h1>
            <p className="text-sm text-muted-foreground">{proposal.client_name}</p>
          </div>
          <StatusBadge status={proposal.status} />
        </div>

        <div className="flex items-center gap-2">
          {/* Copy link */}
          <Button variant="outline" size="sm" onClick={copyLink}>
            {linkCopied ? (
              <>
                <Check className="mr-1.5 h-3.5 w-3.5 text-green-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="mr-1.5 h-3.5 w-3.5" />
                Copy client link
              </>
            )}
          </Button>

          {/* Open client page */}
          <Button variant="outline" size="sm" asChild>
            <Link href={`/p/${proposal.slug}`} target="_blank">
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
              Preview
            </Link>
          </Button>

          {/* Send to client */}
          {proposal.status === 'draft' && (
            <Button size="sm" onClick={handleSend} disabled={sending}>
              <Send className="mr-1.5 h-3.5 w-3.5" />
              {sending ? 'Sending...' : 'Send to Client'}
            </Button>
          )}
        </div>
      </div>

      {/* Public link bar */}
      <div className="mb-6 flex items-center gap-2 rounded-lg border bg-gray-50 px-4 py-2.5">
        <span className="text-xs text-muted-foreground">Client URL:</span>
        <span className="flex-1 truncate text-sm font-mono text-gray-700">{publicUrl}</span>
        <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={copyLink}>
          <Copy className="mr-1 h-3 w-3" />
          {linkCopied ? 'Copied!' : 'Copy'}
        </Button>
      </div>

      {/* Proposal preview (read-only for owner) */}
      <div className="rounded-xl border bg-white px-6 py-4 shadow-sm">
        <ProposalPreview proposal={proposal} mode="owner" />
      </div>
    </div>
  )
}
