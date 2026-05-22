export function Maison() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#111010',
        color: '#EDE8DF',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;0,400;1,200;1,300&family=Inter:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .maison-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
      `}</style>

      {/* Subtle background texture */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'radial-gradient(ellipse 60% 40% at 50% 60%, rgba(184,146,42,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Nav */}
      <nav style={{ padding: '28px 72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 30, height: 30, border: '1px solid rgba(184,146,42,0.6)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 8, height: 8, background: '#B8922A', borderRadius: '50%' }} />
          </div>
          <span style={{ letterSpacing: '0.18em', fontSize: 12.5, fontWeight: 400, color: '#EDE8DF' }}>
            OPTIMISE <span style={{ color: '#B8922A', fontStyle: 'italic', fontFamily: "'Cormorant Garamond', serif", fontSize: 14, fontWeight: 300 }}>Strategy</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 40, fontSize: 11, letterSpacing: '0.14em', color: '#6B6358' }}>
          {['SERVICES', 'MÉTHODE', 'INTERNATIONAL', 'OFFRES', 'CONTACT'].map(item => (
            <span key={item} style={{ cursor: 'pointer' }}>{item}</span>
          ))}
        </div>
        <div style={{ width: 80 }} />
      </nav>

      {/* Hero body — centered */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 72px 60px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 2,
      }}>

        {/* Eyebrow with flanking rules */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 52 }}>
          <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, #B8922A)' }} />
          <span style={{ fontSize: 10.5, letterSpacing: '0.3em', color: '#B8922A', fontWeight: 400 }}>
            ARCHITECTURES STRATÉGIQUES · PARIS
          </span>
          <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, #B8922A)' }} />
        </div>

        {/* Main heading */}
        <h1
          className="maison-serif"
          style={{
            fontSize: 96,
            fontWeight: 200,
            lineHeight: 1.02,
            letterSpacing: '-0.01em',
            color: '#EDE8DF',
            marginBottom: 0,
            maxWidth: 900,
          }}
        >
          Structures
        </h1>
        <h1
          className="maison-serif"
          style={{
            fontSize: 96,
            fontWeight: 200,
            lineHeight: 1.02,
            letterSpacing: '-0.01em',
            fontStyle: 'italic',
            color: '#B8922A',
            marginBottom: 0,
          }}
        >
          intelligentes
        </h1>
        <h1
          className="maison-serif"
          style={{
            fontSize: 96,
            fontWeight: 200,
            lineHeight: 1.02,
            letterSpacing: '-0.01em',
            color: '#EDE8DF',
            marginBottom: 40,
          }}
        >
          pour entrepreneurs exigeants.
        </h1>

        {/* Thin gold rule */}
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, #B8922A, transparent)', margin: '0 auto 36px' }} />

        {/* Subtext */}
        <p style={{
          fontSize: 14,
          lineHeight: 1.9,
          color: '#6B6358',
          fontWeight: 300,
          maxWidth: 520,
          letterSpacing: '0.01em',
          marginBottom: 52,
        }}>
          Architectures juridiques et fiscales sur mesure. Nous sécurisons votre patrimoine et accompagnons votre expansion internationale — en toute conformité.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <button style={{
            background: '#B8922A',
            color: '#111010',
            border: 'none',
            padding: '17px 44px',
            fontSize: 11.5,
            letterSpacing: '0.18em',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            RÉSERVER UN AUDIT STRATÉGIQUE
          </button>
          <button style={{
            background: 'none',
            color: '#EDE8DF',
            border: '1px solid #2A2520',
            padding: '16px 36px',
            fontSize: 11.5,
            letterSpacing: '0.14em',
            fontWeight: 300,
            cursor: 'pointer',
          }}>
            DÉCOUVRIR LA MÉTHODE
          </button>
        </div>
      </div>

      {/* Trust strip */}
      <div style={{
        padding: '20px 72px',
        borderTop: '1px solid #1C1A17',
        display: 'flex',
        justifyContent: 'center',
        gap: 56,
        position: 'relative',
        zIndex: 2,
      }}>
        {[
          'Cabinet Français Agréé',
          '47+ Juridictions',
          'Conformité Totale',
          'Depuis 2012',
          'Discrétion Absolue',
        ].map(item => (
          <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 4, height: 4, background: '#B8922A', borderRadius: '50%' }} />
            <span style={{ fontSize: 10.5, letterSpacing: '0.14em', color: '#3D3830' }}>{item.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
