export default function MaintenancePage() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'sans-serif',
      background: '#0f0f0f',
      color: '#fff',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        🔧 Site en maintenance
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#aaa', maxWidth: '500px' }}>
        Nous effectuons des améliorations. Nous serons de retour très bientôt.
      </p>
    </main>
  )
}
