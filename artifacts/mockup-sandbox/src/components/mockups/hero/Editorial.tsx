export function Editorial() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0C0C0C',
        color: '#F4F1EC',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .editorial-heading { font-family: 'Cormorant Garamond', Georgia, serif; }
      `}</style>

      {/* Nav */}
      <nav style={{ padding: '28px 64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: 32, height: 32, border: '1px solid #B8922A', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 10, height: 10, background: '#B8922A', borderRadius: '50%' }} />
          </div>
          <span style={{ letterSpacing: '0.18em', fontSize: 13, fontWeight: 500, color: '#F4F1EC' }}>
            OPTIMISE <span style={{ color: '#B8922A' }}>Strategy</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 36, fontSize: 12, letterSpacing: '0.12em', color: '#9A9187' }}>
          {['SERVICES', 'MÉTHODE', 'INTERNATIONAL', 'CONTACT'].map(item => (
            <span key={item} style={{ cursor: 'pointer', transition: 'color 0.2s' }}>{item}</span>
          ))}
        </div>
        <button style={{ fontSize: 12, letterSpacing: '0.14em', color: '#B8922A', background: 'none', border: '1px solid #B8922A', padding: '10px 24px', cursor: 'pointer' }}>
          AUDIT GRATUIT
        </button>
      </nav>

      {/* Hero body */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, padding: '80px 64px 60px', alignItems: 'center' }}>

        {/* Left col */}
        <div style={{ paddingRight: 80 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
            <div style={{ width: 40, height: 1, background: '#B8922A' }} />
            <span style={{ fontSize: 11, letterSpacing: '0.22em', color: '#B8922A', fontWeight: 500 }}>
              CABINET DE CONSEIL STRATÉGIQUE
            </span>
          </div>

          <h1
            className="editorial-heading"
            style={{
              fontSize: 88,
              fontWeight: 300,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              marginBottom: 16,
              color: '#F4F1EC',
            }}
          >
            Structures
          </h1>
          <h1
            className="editorial-heading"
            style={{
              fontSize: 88,
              fontWeight: 300,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              fontStyle: 'italic',
              color: '#B8922A',
              marginBottom: 16,
            }}
          >
            intelligentes
          </h1>
          <h1
            className="editorial-heading"
            style={{
              fontSize: 88,
              fontWeight: 300,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              marginBottom: 56,
              color: '#F4F1EC',
            }}
          >
            sur mesure.
          </h1>

          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <button style={{
              background: '#B8922A',
              color: '#0C0C0C',
              border: 'none',
              padding: '16px 36px',
              fontSize: 12,
              letterSpacing: '0.14em',
              fontWeight: 500,
              cursor: 'pointer',
            }}>
              RÉSERVER UN AUDIT
            </button>
            <button style={{
              background: 'none',
              color: '#F4F1EC',
              border: 'none',
              padding: '16px 0',
              fontSize: 12,
              letterSpacing: '0.14em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              <span>NOTRE MÉTHODE</span>
              <span style={{ fontSize: 18 }}>→</span>
            </button>
          </div>
        </div>

        {/* Right col */}
        <div style={{ paddingLeft: 40, borderLeft: '1px solid #1F1F1F' }}>
          <p style={{
            fontSize: 15,
            lineHeight: 1.8,
            color: '#7A746C',
            fontWeight: 300,
            marginBottom: 56,
            maxWidth: 420,
          }}>
            OPTIMISE Strategy conçoit des architectures juridiques, fiscales et stratégiques sur mesure — pour optimiser légalement votre fiscalité, sécuriser votre activité et accompagner votre croissance internationale.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
            {[
              { n: '47+', label: 'Juridictions\nmaîtrisées' },
              { n: '98%', label: 'Taux de\nsatisfaction' },
              { n: '12', label: 'Années\nd\'expertise' },
              { n: '800+', label: 'Dossiers\naboutis' },
            ].map(({ n, label }) => (
              <div key={n}>
                <div
                  className="editorial-heading"
                  style={{ fontSize: 40, fontWeight: 300, color: '#B8922A', lineHeight: 1 }}
                >
                  {n}
                </div>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', color: '#5A5450', marginTop: 6, whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ padding: '24px 64px', borderTop: '1px solid #1A1A1A', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 32 }}>
          {['Paris', 'Genève', 'Dubai', 'Monaco'].map(city => (
            <span key={city} style={{ fontSize: 11, letterSpacing: '0.12em', color: '#3D3830' }}>{city.toUpperCase()}</span>
          ))}
        </div>
        <span style={{ fontSize: 11, color: '#3D3830', letterSpacing: '0.08em' }}>
          Conformité fiscale totale · Cabinet agréé
        </span>
      </div>
    </div>
  );
}
