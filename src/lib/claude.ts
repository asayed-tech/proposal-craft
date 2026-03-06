import Anthropic from '@anthropic-ai/sdk'
import type { ProposalContent } from '@/types/proposal'

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

const SYSTEM_PROMPT = `You are a professional proposal writer for freelancers and agencies.
Your task is to generate a complete, polished business proposal in JSON format.
Return ONLY valid JSON — no markdown fences, no extra text, no explanation.

The JSON must conform to this exact structure:

{
  "cover": {
    "projectTitle": string,
    "clientName": string,
    "date": string,
    "preparerBusiness": string,
    "preparerName": string
  },
  "executiveSummary": {
    "body": string
  },
  "scopeOfWork": {
    "items": [{ "title": string, "description": string }]
  },
  "deliverables": {
    "items": string[]
  },
  "timeline": {
    "phases": [{ "phase": string, "duration": string, "description": string }],
    "totalDuration": string
  },
  "investment": {
    "totalAmount": string,
    "depositRequired": string,
    "paymentTerms": string,
    "currency": string
  },
  "termsAndConditions": {
    "body": string
  },
  "signatureBlock": {
    "clientName": string,
    "clientEmail": string,
    "agreementText": string
  }
}

Writing guidelines:
- executiveSummary.body: 3-4 professional paragraphs. Acknowledge the client's challenge, summarize the solution, and affirm the outcome. Warm yet confident tone. No bullet points.
- scopeOfWork.items: 4-7 items. Each is a specific work area with a clear title and 2-3 sentence description.
- deliverables.items: 5-10 concrete, measurable deliverable strings.
- timeline.phases: Realistic phases for the described scope. 3-5 phases.
- investment.totalAmount: Formatted from the amount provided, e.g. "$4,500"
- investment.depositRequired: Always 50% of total, e.g. "$2,250 (50% deposit)"
- investment.paymentTerms: "50% due upon signing. Remaining 50% due upon project completion."
- termsAndConditions.body: Standard freelance terms covering: ownership of deliverables (transferred upon full payment), revisions policy (2 rounds included), cancellation (deposit non-refundable), confidentiality, limitation of liability, governing law (use placeholder "[Governing State/Country]"). Write as clean professional paragraphs.
- signatureBlock.agreementText: "By signing below, [clientName] agrees to the terms and conditions outlined in this proposal and authorizes [preparerBusiness] to commence work upon receipt of the deposit."

Return ONLY the JSON object. Any non-JSON output will cause a system error.`

export async function generateProposal(params: {
  description: string
  clientName: string
  clientEmail: string
  amountCents: number
  businessName: string
  userName: string
}): Promise<ProposalContent> {
  const { description, clientName, clientEmail, amountCents, businessName, userName } = params
  const formattedAmount = (amountCents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const message = await anthropic.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Generate a proposal with these details:

Project Description: ${description}
Client Name: ${clientName}
Client Email: ${clientEmail}
Proposal Amount: ${formattedAmount} USD
Preparer Business Name: ${businessName}
Preparer Name: ${userName}
Today's Date: ${today}`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Claude')
  }

  // Strip markdown code fences if Claude wraps the JSON
  const raw = content.text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim()
  return JSON.parse(raw) as ProposalContent
}
