export interface ProposalContent {
  cover: {
    projectTitle: string
    clientName: string
    date: string
    preparerBusiness: string
    preparerName: string
  }
  executiveSummary: {
    body: string
  }
  scopeOfWork: {
    items: { title: string; description: string }[]
  }
  deliverables: {
    items: string[]
  }
  timeline: {
    phases: { phase: string; duration: string; description: string }[]
    totalDuration: string
  }
  investment: {
    totalAmount: string
    depositRequired: string
    paymentTerms: string
    currency: string
  }
  termsAndConditions: {
    body: string
  }
  signatureBlock: {
    clientName: string
    clientEmail: string
    agreementText: string
  }
}

export type ProposalStatus = 'draft' | 'sent' | 'signed' | 'paid'

export interface Proposal {
  id: string
  user_id: string
  slug: string
  title: string
  client_name: string
  client_email: string
  status: ProposalStatus
  content: ProposalContent
  amount_cents: number
  stripe_session_id: string | null
  stripe_payment_intent_id: string | null
  signed_at: string | null
  paid_at: string | null
  signature_data: string | null
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  email: string
  business_name: string | null
  full_name: string | null
  created_at: string
  updated_at: string
}
