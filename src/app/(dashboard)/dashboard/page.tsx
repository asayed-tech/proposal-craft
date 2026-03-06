import Link from 'next/link'
import { Plus, FileText } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { ProposalTable } from '@/components/dashboard/ProposalTable'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: proposals } = await supabase
    .from('proposals')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Proposals</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and track all your client proposals
          </p>
        </div>
        <Button asChild>
          <Link href="/proposals/new">
            <Plus className="mr-1.5 h-4 w-4" />
            New Proposal
          </Link>
        </Button>
      </div>

      {proposals && proposals.length > 0 ? (
        <ProposalTable proposals={proposals} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-white py-20">
          <FileText className="h-10 w-10 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">No proposals yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your first AI-powered proposal in seconds
          </p>
          <Button asChild className="mt-6">
            <Link href="/proposals/new">
              <Plus className="mr-1.5 h-4 w-4" />
              Create proposal
            </Link>
          </Button>
        </div>
      )}
    </div>
  )
}
