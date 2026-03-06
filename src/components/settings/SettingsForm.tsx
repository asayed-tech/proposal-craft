'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Profile } from '@/types/proposal'

export function SettingsForm({ profile }: { profile: Profile | null }) {
  const supabase = createClient()
  const [businessName, setBusinessName] = useState(profile?.business_name || '')
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await supabase
      .from('profiles')
      .update({ business_name: businessName, full_name: fullName })
      .eq('id', profile?.id)
    setLoading(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Business Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="business">Business name</Label>
            <Input
              id="business"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Acme Agency"
            />
            <p className="text-xs text-muted-foreground">
              This appears in your proposals as the service provider
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Your full name</Label>
            <Input
              id="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Jane Smith"
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : saved ? 'Saved!' : 'Save changes'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
