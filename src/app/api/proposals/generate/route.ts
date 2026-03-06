import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateProposal } from '@/lib/claude'
import { nanoid } from 'nanoid'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { description, clientName, clientEmail, amountCents } = await request.json()

    if (!description || !clientName || !clientEmail || !amountCents) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Get user profile for business name
    const { data: profile } = await supabase
      .from('profiles')
      .select('business_name, full_name')
      .eq('id', user.id)
      .single()

    const businessName = profile?.business_name || 'Our Company'
    const userName = profile?.full_name || user.email || 'Team'

    // Generate proposal content via Claude
    const content = await generateProposal({
      description,
      clientName,
      clientEmail,
      amountCents,
      businessName,
      userName,
    })

    // Create proposal in database
    const slug = nanoid(10)
    const title = content.cover.projectTitle

    const { data: proposal, error } = await supabase
      .from('proposals')
      .insert({
        user_id: user.id,
        slug,
        title,
        client_name: clientName,
        client_email: clientEmail,
        status: 'draft',
        content,
        amount_cents: amountCents,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ id: proposal.id, slug: proposal.slug })
  } catch (err) {
    console.error('[generate] Error:', err)
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
