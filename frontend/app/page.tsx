import Navbar       from './components/ui/Navbar'
import Hero          from './components/sections/Hero'
import ImageCatalog  from './components/sections/ImageCatalog'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ImageCatalog />

      {/* Placeholder next section — so you can see the unpin transition */}
      <section style={{
        minHeight: '100vh',
        background: 'var(--color-bg-deep)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 2,
      }}>
        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
          color: 'rgba(59,158,255,0.25)',
          letterSpacing: '0.05em',
          fontStyle: 'italic',
          textAlign: 'center',
        }}>
          Destinations section coming next →
        </p>
      </section>
    </main>
  )
}