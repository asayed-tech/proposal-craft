import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { ConfettiBlast } from '@/components/success/ConfettiBlast'
import { Button } from '@/components/ui/button'

export default async function SuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ session_id?: string }>
}) {
  const { slug } = await params
  await searchParams // consumed but not needed for display

  const supabase = await createClient()
  const { data: proposal } = await supabase
    .from('proposals')
    .select('title, client_name, content, amount_cents')
    .eq('slug', slug)
    .single()

  const formattedAmount = proposal
    ? (proposal.amount_cents / 100).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
      })
    : ''

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <ConfettiBlast />

      <div className="w-full max-w-md rounded-2xl border bg-white p-10 text-center shadow-lg">
        <div className="mb-4 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-5xl">
            🎉
          </div>
        </div>

        <h1 className="text-2xl font-bold">You&apos;re all set!</h1>
        <p className="mt-2 text-muted-foreground">
          Your proposal has been signed and your payment of{' '}
          <span className="font-semibold text-foreground">{formattedAmount}</span> was processed
          successfully.
        </p>

        {proposal && (
          <div className="mt-6 rounded-lg bg-gray-50 p-4 text-left text-sm">
            <p className="font-medium">{proposal.title}</p>
            <p className="mt-0.5 text-muted-foreground">For {proposal.client_name}</p>
          </div>
        )}

        <div className="mt-6 space-y-3">
          <p className="text-sm text-muted-foreground">
            A confirmation has been sent to your email. The team will be in touch shortly to kick
            things off.
          </p>
        </div>

        <Button asChild className="mt-6 w-full" variant="outline">
          <Link href={`/p/${slug}`}>View proposal</Link>
        </Button>
      </div>
    </div>
  )
}
