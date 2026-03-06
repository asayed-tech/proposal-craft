import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { PublicProposalView } from '@/components/proposals/PublicProposalView'

export default async function PublicProposalPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: proposal } = await supabase
    .from('proposals')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!proposal) notFound()

  if (proposal.status === 'draft') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-lg font-medium">This proposal isn&apos;t ready yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            The sender is still preparing this proposal. Check back soon.
          </p>
        </div>
      </div>
    )
  }

  return <PublicProposalView proposal={proposal} />
}
