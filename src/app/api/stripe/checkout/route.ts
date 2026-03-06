import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const { slug } = await request.json()

  if (!slug) {
    return NextResponse.json({ error: 'Missing slug' }, { status: 400 })
  }

  const supabase = await createServiceClient()

  const { data: proposal, error } = await supabase
    .from('proposals')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !proposal) {
    return NextResponse.json({ error: 'Proposal not found' }, { status: 404 })
  }

  if (proposal.status === 'paid') {
    return NextResponse.json({ error: 'Already paid' }, { status: 400 })
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    customer_email: proposal.client_email,
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: proposal.amount_cents,
          product_data: {
            name: proposal.title,
            description: `Proposal for ${proposal.client_name}`,
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      proposal_slug: slug,
      proposal_id: proposal.id,
    },
    success_url: `${appUrl}/p/${slug}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/p/${slug}`,
  })

  // Save the session ID to the proposal
  await supabase
    .from('proposals')
    .update({ stripe_session_id: session.id })
    .eq('slug', slug)

  return NextResponse.json({ url: session.url })
}
