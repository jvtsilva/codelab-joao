import { Suspense } from 'react'
import { DashboardClient } from '@/components/dashboard-client'

export default function DashboardPage() {
  return (
    <main className="flex-1">
      <Suspense fallback={null}>
        <DashboardClient />
      </Suspense>
    </main>
  )
}