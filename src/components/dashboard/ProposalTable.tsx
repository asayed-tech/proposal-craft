'use client'

import Link from 'next/link'
import { Copy, ExternalLink } from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import { Button } from '@/components/ui/button'
import type { Proposal } from '@/types/proposal'

function formatCurrency(cents: number) {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function ProposalTable({ proposals }: { proposals: Proposal[] }) {
  function copyLink(slug: string) {
    const url = `${window.location.origin}/p/${slug}`
    navigator.clipboard.writeText(url)
  }

  return (
    <div className="rounded-lg border bg-white">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Title
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Client
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Amount
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Created
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {proposals.map((proposal) => (
            <tr key={proposal.id} className="border-b last:border-0 hover:bg-gray-50">
              <td className="px-6 py-4">
                <Link
                  href={`/proposals/${proposal.id}`}
                  className="font-medium hover:underline"
                >
                  {proposal.title}
                </Link>
              </td>
              <td className="px-6 py-4 text-sm text-muted-foreground">
                <div>{proposal.client_name}</div>
                <div className="text-xs">{proposal.client_email}</div>
              </td>
              <td className="px-6 py-4 text-sm font-medium">
                {formatCurrency(proposal.amount_cents)}
              </td>
              <td className="px-6 py-4">
                <StatusBadge status={proposal.status} />
              </td>
              <td className="px-6 py-4 text-sm text-muted-foreground">
                {formatDate(proposal.created_at)}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyLink(proposal.slug)}
                    title="Copy client link"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/p/${proposal.slug}`} target="_blank" title="View client page">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/proposals/${proposal.id}`}>Edit</Link>
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
