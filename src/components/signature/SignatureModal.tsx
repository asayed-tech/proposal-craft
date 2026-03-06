'use client'

import { useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type SignatureCanvas from 'react-signature-canvas'

// Dynamic import with the wrapper that has proper ref forwarding
const SignatureCanvasWrapper = dynamic(
  () => import('./SignatureCanvasWrapper').then((mod) => mod.SignatureCanvasWrapper),
  { ssr: false }
)

interface SignatureModalProps {
  open: boolean
  onClose: () => void
  onSign: (signatureData: string) => Promise<void>
  clientName: string
}

export function SignatureModal({ open, onClose, onSign, clientName }: SignatureModalProps) {
  const canvasRef = useRef<SignatureCanvas>(null)
  const [typedName, setTypedName] = useState(clientName)
  const [activeTab, setActiveTab] = useState('draw')
  const [loading, setLoading] = useState(false)

  function clearCanvas() {
    canvasRef.current?.clear()
  }

  async function handleConfirm() {
    let signatureData: string

    if (activeTab === 'draw') {
      if (!canvasRef.current || canvasRef.current.isEmpty()) {
        alert('Please draw your signature before confirming.')
        return
      }
      signatureData = canvasRef.current.toDataURL('image/png')
    } else {
      if (!typedName.trim()) {
        alert('Please enter your name.')
        return
      }
      signatureData = typedName.trim()
    }

    setLoading(true)
    await onSign(signatureData)
    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Sign Proposal</DialogTitle>
          <DialogDescription>
            By signing, you agree to the terms and conditions outlined in this proposal.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="draw">Draw signature</TabsTrigger>
            <TabsTrigger value="type">Type signature</TabsTrigger>
          </TabsList>

          <TabsContent value="draw" className="mt-4">
            <div className="space-y-2">
              <div className="relative overflow-hidden rounded-lg border bg-white">
                <SignatureCanvasWrapper
                  ref={canvasRef}
                  canvasProps={{
                    width: 440,
                    height: 180,
                    className: 'w-full touch-none',
                    style: { display: 'block' },
                  }}
                  penColor="#1a1a1a"
                />
                <div className="pointer-events-none absolute bottom-2 left-0 right-0 flex justify-center">
                  <div className="h-px w-3/4 bg-gray-200" />
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs"
                onClick={clearCanvas}
              >
                Clear
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="type" className="mt-4">
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="typed-sig">Full name</Label>
                <Input
                  id="typed-sig"
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                  placeholder="Type your full name"
                />
              </div>
              <div className="flex min-h-[80px] items-center justify-center rounded-lg border bg-white px-6">
                <span
                  className="text-3xl text-gray-800"
                  style={{ fontFamily: 'Brush Script MT, cursive' }}
                >
                  {typedName || 'Your signature'}
                </span>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={loading}>
            {loading ? 'Processing...' : 'Confirm & Proceed to Payment'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
