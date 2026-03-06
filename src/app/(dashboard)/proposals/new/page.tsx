'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function NewProposalPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [description, setDescription] = useState('')
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [amount, setAmount] = useState('')

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const amountCents = Math.round(parseFloat(amount) * 100)

    try {
      const res = await fetch('/api/proposals/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, clientName, clientEmail, amountCents }),
      })

      const text = await res.text()
      const data = text ? JSON.parse(text) : {}

      if (!res.ok) {
        setError(data.error || `Error ${res.status}: Failed to generate proposal`)
        setLoading(false)
        return
      }

      router.push(`/proposals/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error. Check the console.')
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">New Proposal</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Describe your project and let AI write the full proposal for you
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-lg border bg-white py-24">
          <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
          <p className="mt-4 font-medium">Generating your proposal...</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Claude is crafting a professional proposal. This takes about 15-30 seconds.
          </p>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              AI Proposal Generator
            </CardTitle>
            <CardDescription>
              Fill in the details below and Claude will write the full proposal for you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerate} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clientName">Client name</Label>
                  <Input
                    id="clientName"
                    placeholder="Acme Corp"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clientEmail">Client email</Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    placeholder="john@acme.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Proposal amount (USD)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="5000"
                    min="1"
                    step="0.01"
                    className="pl-7"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Project description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what you'll be building or doing for this client. Include the main goals, what's in scope, any specific requirements, and the timeline if you have one. The more detail you give, the better the proposal will be."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  1-3 paragraphs work best. Claude will expand this into a full proposal.
                </p>
              </div>

              {error && (
                <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>
              )}

              <Button type="submit" className="w-full" size="lg">
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Proposal with AI
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
