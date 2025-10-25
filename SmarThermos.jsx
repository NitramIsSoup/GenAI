import React, { useState, useEffect } from 'react';

export default function SmartThermosLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [temp, setTemp] = useState(65);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTemp(prev => {
        const next = prev + (Math.random() - 0.5) * 2;
        return Math.max(60, Math.min(70, next));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      {/* Navigation */}
      <nav style={{...styles.nav, ...(scrolled ? styles.navScrolled : {})}}>
        <div style={styles.navContent}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>🌡️</span>
            <span style={styles.logoText}>SmarThermos</span>
          </div>
          <div style={styles.navLinks}>
            <a href="#features" style={styles.navLink}>Funksjoner</a>
            <a href="#specs" style={styles.navLink}>Spesifikasjoner</a>
            <a href="#contact" style={styles.navLink}>Kontakt</a>
          </div>
          <button style={styles.btnPrimary}>Kjøp nå</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroLeft}>
            <div style={styles.badge}>
              <span style={styles.badgeText}>Ny innovasjon 2025</span>
            </div>
            <h1 style={styles.heroTitle}>
              Hold perfekt<br />
              <span style={styles.heroTitleGradient}>temperatur</span>
            </h1>
            <p style={styles.heroDescription}>
              SmarThermos er verdens første smarte termosflaske med innebygd termometer og digitalt display. 
              Hold drikkene dine perfekt varme eller kalde, mens du alltid vet nøyaktig temperatur.
            </p>
            <div style={styles.heroButtons}>
              <button style={styles.btnHero}>Bestill nå - 599 kr</button>
              <button style={styles.btnSecondary}>Se demo</button>
            </div>
            <div style={styles.stats}>
              <div style={styles.statItem}>
                <div style={styles.statNumber}>24t</div>
                <div style={styles.statLabel}>Varm drikke</div>
              </div>
              <div style={styles.statItem}>
                <div style={styles.statNumber}>48t</div>
                <div style={styles.statLabel}>Kald drikke</div>
              </div>
              <div style={styles.statItem}>
                <div style={styles.statNumber}>500ml</div>
                <div style={styles.statLabel}>Kapasitet</div>
              </div>
            </div>
          </div>
          
          <div style={styles.heroRight}>
            <div style={styles.glowEffect}></div>
            <div style={styles.productCard}>
              <img 
                src="/GenAI_ArtlistIO.jpg" 
                alt="SmarThermos"
                style={styles.productImage}
              />
              <div style={styles.tempDisplay}>
                <div style={styles.tempNumber}>{temp.toFixed(1)}°C</div>
                <div style={styles.tempLabel}>Sanntid temperatur</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" style={styles.features}>
        <div style={styles.featuresContent}>
          <div style={styles.featuresHeader}>
            <h2 style={styles.featuresTitle}>
              Smart teknologi møter klassisk design
            </h2>
            <p style={styles.featuresSubtitle}>
              Alt du trenger i én termosflaske
            </p>
          </div>
          
          <div style={styles.featureGrid}>
            <div style={styles.featureCard}>
              <div style={{...styles.featureIcon, background: 'rgba(6, 182, 212, 0.2)'}}>
                🌡️
              </div>
              <h3 style={styles.featureTitle}>Digital temperaturvisning</h3>
              <p style={styles.featureText}>
                Innebygd presisjon-termometer med digitalt OLED-display viser nøyaktig temperatur i sanntid. Ingen gjetteleker mer.
              </p>
            </div>

            <div style={styles.featureCard}>
              <div style={{...styles.featureIcon, background: 'rgba(59, 130, 246, 0.2)'}}>
                ⚡
              </div>
              <h3 style={styles.featureTitle}>Lang batteritid</h3>
              <p style={styles.featureText}>
                Oppladbart batteri som varer i uker. USB-C lading sikrer du alltid har strøm når du trenger det.
              </p>
            </div>

            <div style={styles.featureCard}>
              <div style={{...styles.featureIcon, background: 'rgba(168, 85, 247, 0.2)'}}>
                🛡️
              </div>
              <h3 style={styles.featureTitle}>Dobbel isolasjon</h3>
              <p style={styles.featureText}>
                Vakuum-isolert stål med dobbelt vegg holder temperaturen perfekt i opptil 48 timer. Lekkasjefri design.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={styles.cta}>
        <div style={styles.ctaCard}>
          <div style={styles.ctaOverlay}></div>
          <div style={styles.ctaContent}>
            <h2 style={styles.ctaTitle}>
              Klar for smartere drikkeopplevelse?
            </h2>
            <p style={styles.ctaText}>
              Bli med over 10 000 fornøyde kunder som allerede har oppgradert til SmarThermos
            </p>
            <button style={styles.btnCta}>
              Bestill din SmarThermos i dag
            </button>
            <p style={styles.ctaFootnote}>Gratis frakt • 30 dagers returrett • 2 års garanti</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerLogo}>
            <span style={styles.footerIcon}>🌡️</span>
            <span style={styles.footerText}>SmarThermos</span>
          </div>
          <p style={styles.footerCopyright}>© 2025 SmarThermos. Alle rettigheter reservert.</p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(to bottom right, #0f172a, #1e3a8a, #0f172a)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 1000,
    transition: 'all 0.3s ease',
    background: 'transparent',
  },
  navScrolled: {
    background: 'rgba(15, 23, 42, 0.95)',
    backdropFilter: 'blur(12px)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
  },
  navContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '1rem 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  logoIcon: {
    fontSize: '2rem',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
  },
  navLink: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    transition: 'color 0.2s',
    cursor: 'pointer',
  },
  btnPrimary: {
    background: '#06b6d4',
    color: 'white',
    padding: '0.5rem 1.5rem',
    borderRadius: '9999px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  hero: {
    paddingTop: '8rem',
    paddingBottom: '5rem',
    padding: '8rem 1.5rem 5rem',
  },
  heroContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '3rem',
    alignItems: 'center',
  },
  heroLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  badge: {
    display: 'inline-block',
    width: 'fit-content',
  },
  badgeText: {
    background: 'rgba(6, 182, 212, 0.2)',
    color: '#67e8f9',
    padding: '0.5rem 1rem',
    borderRadius: '9999px',
    fontSize: '0.875rem',
    fontWeight: '600',
    border: '1px solid rgba(6, 182, 212, 0.3)',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    color: 'white',
    lineHeight: '1.2',
    margin: 0,
  },
  heroTitleGradient: {
    background: 'linear-gradient(to right, #22d3ee, #60a5fa)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroDescription: {
    fontSize: '1.25rem',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.75',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  btnHero: {
    background: 'linear-gradient(to right, #06b6d4, #3b82f6)',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '9999px',
    fontWeight: 'bold',
    fontSize: '1.125rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 30px rgba(6, 182, 212, 0.5)',
  },
  btnSecondary: {
    border: '2px solid rgba(255, 255, 255, 0.3)',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '9999px',
    fontWeight: '600',
    background: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  stats: {
    display: 'flex',
    gap: '2rem',
    paddingTop: '1rem',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
  },
  statNumber: {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    color: '#22d3ee',
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  heroRight: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowEffect: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to right, #06b6d4, #3b82f6)',
    borderRadius: '50%',
    filter: 'blur(60px)',
    opacity: 0.2,
    animation: 'pulse 2s infinite',
  },
  productCard: {
    position: 'relative',
    background: 'linear-gradient(to bottom right, rgba(30, 41, 59, 0.5), rgba(15, 23, 42, 0.5))',
    backdropFilter: 'blur(20px)',
    borderRadius: '1.5rem',
    padding: '2rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
    maxWidth: '450px',
  },
  productImage: {
    width: '100%',
    height: 'auto',
    borderRadius: '1rem',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
  },
  tempDisplay: {
    position: 'absolute',
    top: '3rem',
    right: '3rem',
    background: 'rgba(15, 23, 42, 0.9)',
    backdropFilter: 'blur(12px)',
    padding: '1rem',
    borderRadius: '1rem',
    border: '1px solid rgba(6, 182, 212, 0.3)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
  },
  tempNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#22d3ee',
  },
  tempLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: '0.875rem',
    marginTop: '0.25rem',
  },
  features: {
    padding: '5rem 1.5rem',
    background: 'rgba(30, 41, 59, 0.3)',
  },
  featuresContent: {
    maxWidth: '1280px',
    margin: '0 auto',
  },
  featuresHeader: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  featuresTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1rem',
  },
  featuresSubtitle: {
    fontSize: '1.25rem',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  },
  featureCard: {
    background: 'linear-gradient(to bottom right, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8))',
    backdropFilter: 'blur(20px)',
    padding: '2rem',
    borderRadius: '1rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s',
  },
  featureIcon: {
    width: '4rem',
    height: '4rem',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    marginBottom: '1.5rem',
  },
  featureTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1rem',
  },
  featureText: {
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.75',
  },
  cta: {
    padding: '5rem 1.5rem',
  },
  ctaCard: {
    maxWidth: '900px',
    margin: '0 auto',
    background: 'linear-gradient(to right, #06b6d4, #3b82f6)',
    borderRadius: '1.5rem',
    padding: '3rem',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  ctaOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent)',
  },
  ctaContent: {
    position: 'relative',
    zIndex: 10,
  },
  ctaTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1.5rem',
  },
  ctaText: {
    fontSize: '1.25rem',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: '2rem',
  },
  btnCta: {
    background: 'white',
    color: '#3b82f6',
    padding: '1rem 2.5rem',
    borderRadius: '9999px',
    fontWeight: 'bold',
    fontSize: '1.125rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
  },
  ctaFootnote: {
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: '1rem',
  },
  footer: {
    background: 'rgba(15, 23, 42, 0.5)',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '3rem 1.5rem',
  },
  footerContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  footerLogo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  footerIcon: {
    fontSize: '1.5rem',
  },
  footerText: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: 'white',
  },
  footerCopyright: {
    margin: 0,
  },
};