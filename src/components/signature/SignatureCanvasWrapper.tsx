'use client'

import { forwardRef } from 'react'
import ReactSignatureCanvas from 'react-signature-canvas'
import type SignatureCanvas from 'react-signature-canvas'

export const SignatureCanvasWrapper = forwardRef<SignatureCanvas, React.ComponentProps<typeof ReactSignatureCanvas>>(
  function SignatureCanvasWrapper(props, ref) {
    return <ReactSignatureCanvas ref={ref} {...props} />
  }
)
