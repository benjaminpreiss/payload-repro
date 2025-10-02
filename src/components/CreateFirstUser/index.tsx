import type { AdminViewServerProps } from 'payload'

import { Gutter } from '@payloadcms/ui'
import type React from 'react'

export default function CreateFirstUser(props: AdminViewServerProps) {
  return (
    <Gutter>
      <h1>Custom Default Root View</h1>
      <p>This view uses the Default Template.</p>
    </Gutter>
  )
}
