import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const { slug, signatureData } = await request.json()

  if (!slug || !signatureData) {
    return NextResponse.json({ error: 'Missing slug or signatureData' }, { status: 400 })
  }

  // Use service client to bypass RLS — this route has no user session
  const supabase = await createServiceClient()

  const { data, error } = await supabase
    .from('proposals')
    .update({
      signature_data: signatureData,
      signed_at: new Date().toISOString(),
      status: 'signed',
    })
    .eq('slug', slug)
    .in('status', ['sent', 'draft']) // allow signing in both states
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
