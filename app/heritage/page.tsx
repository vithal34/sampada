import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import HeritageLegacy from '@/components/HeritageLegacy'

export default function HeritagePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeritageLegacy />
      <Footer />
    </main>
  )
}

