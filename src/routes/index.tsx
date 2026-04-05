import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: ChurchHome,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navLinks = [
    { href: '#about', en: 'About', fr: 'À Propos' },
    { href: '#teachings', en: 'Teachings', fr: 'Enseignements' },
    { href: '#spiritual-warfare', en: 'Spiritual Warfare', fr: 'Guerre Spirituelle' },
    { href: '#testimonies', en: 'Testimonies', fr: 'Témoignages' },
    { href: '#prayer', en: 'Receive Prayer', fr: 'Recevez la Prière' },
  ]

  return (
    <header style={{ background: 'rgba(15,23,41,0.97)', borderBottom: '1px solid rgba(201,162,39,0.2)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        {/* Logo + Name */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src="/church-logo.png" alt="Jesus le Bon Berger" style={{ height: '48px', width: '48px', objectFit: 'contain', borderRadius: '50%' }} />
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1rem', fontWeight: 600, lineHeight: 1.1 }}>Jesus le Bon Berger</div>
            <div style={{ fontSize: '0.65rem', color: 'rgba(232,213,183,0.6)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Grapevine, TX</div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }} className="hidden md:flex">
          {navLinks.map(l => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.en}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e8c44a', display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px' }}
          className="flex md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{ display: 'block', width: '24px', height: '2px', background: '#e8c44a', transition: 'all 0.2s' }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: 'rgba(15,23,41,0.98)', borderTop: '1px solid rgba(201,162,39,0.15)', padding: '1rem 1.5rem 1.5rem' }}>
          {navLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              style={{ display: 'block', padding: '0.7rem 0', color: 'rgba(232,213,183,0.85)', textDecoration: 'none', fontSize: '0.9rem', borderBottom: '1px solid rgba(201,162,39,0.1)' }}
              onClick={() => setMobileOpen(false)}
            >
              {l.en} <span style={{ color: 'rgba(201,162,39,0.6)', fontSize: '0.8rem' }}>/ {l.fr}</span>
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, #0a1220 0%, #1a2f4a 40%, #2d4a2a 70%, #0f1729 100%)',
      }} />
      {/* Decorative light rays */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 80% at 50% 20%, rgba(201,162,39,0.12) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 40% 60% at 30% 10%, rgba(180,220,140,0.08) 0%, transparent 60%)',
        pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '860px', padding: '0 1.5rem' }}>
        {/* Scripture badge */}
        <div style={{
          display: 'inline-block',
          border: '1px solid rgba(201,162,39,0.4)',
          borderRadius: '2px',
          padding: '0.35rem 1rem',
          marginBottom: '1.5rem',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#e8c44a',
          background: 'rgba(201,162,39,0.08)'
        }}>
          John 1:12 &nbsp;·&nbsp; Jean 1:12
        </div>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '0.5rem', color: '#f5e6b8' }}>
          He gave us the right to become
        </h1>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1rem', background: 'linear-gradient(135deg, #c9a227, #e8c44a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          God's Children / Enfants de Dieu
        </h1>

        <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '1.5rem auto' }} />

        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'rgba(232,213,183,0.85)', lineHeight: 1.75, marginBottom: '0.5rem', maxWidth: '680px', margin: '0 auto 0.5rem' }}>
          Welcome to a community rooted in prayer, the Word of God, and the transformation of faith.
        </p>
        <p style={{ fontSize: '1rem', color: 'rgba(201,162,39,0.75)', fontStyle: 'italic', marginBottom: '2.5rem' }}>
          Bienvenue dans une communauté fondée sur la prière, la Parole de Dieu et la transformation par la foi.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#prayer" className="btn-primary">
            Receive Prayer / Recevez la Prière
          </a>
          <a href="#about" className="btn-outline">
            Discover the Ministry
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, transparent, #c9a227)' }} />
      </div>
    </section>
  )
}

function Mission() {
  const cards = [
    {
      icon: '🙏',
      en_title: 'Prayer & Healing',
      fr_title: 'Prière & Guérison',
      en_desc: 'We believe in the transforming power of prayer. Our intercessory team stands ready 24/7 to lift up your needs before the Lord.',
      fr_desc: 'Nous croyons en la puissance transformatrice de la prière. Notre équipe d\'intercession est disponible 24h/24 pour présenter vos besoins au Seigneur.',
    },
    {
      icon: '📖',
      en_title: 'Biblical Teachings',
      fr_title: 'Enseignements Bibliques',
      en_desc: 'Rooted in Scripture, our teachings illuminate the depth of God\'s Word to equip every believer for a life of purpose and spiritual growth.',
      fr_desc: 'Ancrés dans l\'Écriture, nos enseignements illuminent la profondeur de la Parole de Dieu pour équiper chaque croyant à une vie de but et de croissance spirituelle.',
    },
    {
      icon: '⚔️',
      en_title: 'Spiritual Warfare',
      fr_title: 'Guerre Spirituelle',
      en_desc: 'Learn to stand firm in faith, clothe yourself in the full armor of God, and walk in victory over every spiritual stronghold.',
      fr_desc: 'Apprenez à tenir ferme dans la foi, à revêtir toute l\'armure de Dieu et à marcher dans la victoire sur toute forteresse spirituelle.',
    },
  ]

  return (
    <section id="about" style={{ padding: '6rem 1.5rem', background: '#0f1729' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.75rem' }}>Our Mission / Notre Mission</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#f5e6b8', marginBottom: '1rem' }}>
            Guiding Souls Toward the Divine Light
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '0 auto 1.5rem' }} />
          <p style={{ maxWidth: '680px', margin: '0 auto', color: 'rgba(232,213,183,0.8)', lineHeight: 1.8, fontSize: '1.05rem' }}>
            Jesus le Bon Berger is a bilingual ministry dedicated to nurturing believers through biblical teachings, fervent prayer, and deep fellowship — building a community that reflects Christ's love.
          </p>
          <p style={{ maxWidth: '680px', margin: '1rem auto 0', color: 'rgba(201,162,39,0.7)', lineHeight: 1.8, fontStyle: 'italic', fontSize: '0.95rem' }}>
            Jésus le Bon Berger est un ministère bilingue dédié à la croissance des croyants par des enseignements bibliques, la prière fervente et la communion fraternelle.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {cards.map((c, i) => (
            <div key={i} className="card-church">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{c.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: '#e8c44a', marginBottom: '0.25rem' }}>{c.en_title}</h3>
              <p style={{ fontSize: '0.75rem', color: 'rgba(201,162,39,0.65)', fontStyle: 'italic', marginBottom: '0.75rem' }}>{c.fr_title}</p>
              <p style={{ color: 'rgba(232,213,183,0.8)', lineHeight: 1.7, fontSize: '0.92rem', marginBottom: '0.75rem' }}>{c.en_desc}</p>
              <p style={{ color: 'rgba(201,162,39,0.55)', lineHeight: 1.7, fontSize: '0.85rem', fontStyle: 'italic' }}>{c.fr_desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SpiritualWarfare() {
  const topics = [
    {
      en_title: 'The Human Heart',
      fr_title: 'Le Cœur Humain',
      en_desc: 'The battlefield begins within. Understanding the condition of the heart is the first step toward spiritual freedom.',
      fr_desc: 'Le champ de bataille commence à l\'intérieur. Comprendre la condition du cœur est la première étape vers la liberté spirituelle.',
    },
    {
      en_title: 'The Cross of Salvation',
      fr_title: 'La Croix du Salut',
      en_desc: 'Christ\'s victory on the cross is the foundation of our authority over every spiritual enemy.',
      fr_desc: 'La victoire du Christ sur la croix est le fondement de notre autorité sur tout ennemi spirituel.',
    },
    {
      en_title: 'The Armor of God',
      fr_title: 'L\'Armure de Dieu',
      en_desc: 'Put on the full armor of God — truth, righteousness, peace, faith, salvation, and the Word — to stand firm.',
      fr_desc: 'Revêtez toute l\'armure de Dieu — vérité, justice, paix, foi, salut et la Parole — pour tenir ferme.',
    },
  ]

  return (
    <section id="spiritual-warfare" style={{ padding: '6rem 1.5rem', background: '#1a2540', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,162,39,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="grid-cols-1 md:grid-cols-2">
          {/* Left: image + quote */}
          <div>
            <div style={{
              width: '100%',
              aspectRatio: '3/4',
              background: 'linear-gradient(180deg, #2d4a2a 0%, #1a1a2e 50%, #c9a227 100%)',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              marginBottom: '2rem'
            }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(45,74,42,0.8) 0%, rgba(15,23,41,0.6) 50%, rgba(201,162,39,0.3) 100%)' }} />
              {/* Cross symbol */}
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '5rem', opacity: 0.9 }}>✝</div>
                <div style={{ color: '#e8c44a', fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', marginTop: '1rem', opacity: 0.8 }}>The Cross of Victory</div>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, rgba(201,162,39,0.2), transparent)' }} />
            </div>

            <blockquote style={{ borderLeft: '3px solid #c9a227', paddingLeft: '1.25rem', margin: 0 }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.05rem', fontStyle: 'italic', color: '#f5e6b8', lineHeight: 1.7, marginBottom: '0.5rem' }}>
                "For out of the heart come evil thoughts, murder, adultery, sexual immorality, theft, false witness, slander."
              </p>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '0.95rem', fontStyle: 'italic', color: 'rgba(201,162,39,0.7)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                « Car c'est du cœur que viennent les mauvaises pensées, les meurtres... »
              </p>
              <cite style={{ fontSize: '0.8rem', color: '#c9a227', letterSpacing: '0.05em' }}>Matthew 15:19 / Matthieu 15:19</cite>
            </blockquote>
          </div>

          {/* Right: topics */}
          <div>
            <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.75rem' }}>Spiritual Warfare / Guerre Spirituelle</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#f5e6b8', marginBottom: '1rem', lineHeight: 1.2 }}>
              Stand Firm in the Battle
            </h2>
            <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', marginBottom: '2rem' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
              {topics.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '32px', height: '32px', background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#e8c44a', fontSize: '0.85rem', fontWeight: 600 }}>
                    {i + 1}
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#e8c44a', marginBottom: '0.15rem' }}>{t.en_title}</h3>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(201,162,39,0.6)', fontStyle: 'italic', marginBottom: '0.5rem' }}>{t.fr_title}</p>
                    <p style={{ color: 'rgba(232,213,183,0.75)', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: '0.25rem' }}>{t.en_desc}</p>
                    <p style={{ color: 'rgba(201,162,39,0.5)', fontSize: '0.82rem', lineHeight: 1.65, fontStyle: 'italic' }}>{t.fr_desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#teachings" className="btn-primary">Discover the Teachings</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Teachings() {
  const articles = [
    {
      category: 'Spiritual Warfare',
      en_title: 'The Cross: Symbol of Victory',
      fr_title: 'La Croix : Symbole de Victoire',
      readTime: '15 min read',
      color: '#c9a227',
    },
    {
      category: 'Bible Study',
      en_title: 'The Word as a Seed',
      fr_title: 'La Parole comme Semence',
      readTime: '20 min read',
      color: '#4a9c6f',
    },
    {
      category: 'Community',
      en_title: 'The Power of Group Prayer',
      fr_title: 'La Force de la Prière en Groupe',
      readTime: '12 min read',
      color: '#5b7ec9',
    },
  ]

  return (
    <section id="teachings" style={{ padding: '6rem 1.5rem', background: '#0f1729' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.75rem' }}>Teachings / Enseignements</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#f5e6b8', marginBottom: '0.5rem' }}>
            Ministry of Spiritual Growth
          </h2>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: 'rgba(201,162,39,0.7)', fontStyle: 'italic', marginBottom: '1rem' }}>
            Ministère de Croissance Spirituelle
          </p>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '0 auto' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {articles.map((a, i) => (
            <article key={i} className="card-church" style={{ cursor: 'pointer' }}>
              <div style={{ height: '180px', background: `linear-gradient(135deg, ${a.color}22, ${a.color}44)`, borderRadius: '2px', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${a.color}33` }}>
                <div style={{ fontSize: '3rem' }}>
                  {i === 0 ? '✝' : i === 1 ? '📖' : '🙏'}
                </div>
              </div>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: a.color, background: `${a.color}22`, padding: '0.2rem 0.5rem', borderRadius: '2px' }}>{a.category}</span>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#f5e6b8', marginTop: '0.75rem', marginBottom: '0.25rem' }}>{a.en_title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'rgba(201,162,39,0.65)', fontStyle: 'italic', marginBottom: '0.75rem' }}>{a.fr_title}</p>
              <p style={{ fontSize: '0.78rem', color: 'rgba(232,213,183,0.5)', letterSpacing: '0.05em' }}>{a.readTime}</p>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <a href="https://youtube.com/@jesuslebonberger5394" target="_blank" rel="noopener noreferrer" className="btn-outline">
            View All Teachings / Voir tous les enseignements
          </a>
        </div>
      </div>
    </section>
  )
}

function PrayerRequest() {
  const [fields, setFields] = useState({ name: '', email: '', prayer: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'prayer-request', ...fields }),
    })
    setSubmitted(true)
  }

  return (
    <section id="prayer" style={{ padding: '6rem 1.5rem', background: '#1a2540', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(201,162,39,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#f5e6b8', marginBottom: '0.5rem' }}>
            Do You Need Prayer?
          </h2>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: 'rgba(201,162,39,0.7)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
            Avez-vous besoin de prières ?
          </p>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '0 auto 2rem' }} />

          {/* Stats */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            {[
              { stat: '24/7', label: 'Available / Disponible' },
              { stat: '100%', label: 'Confidential / Confidentiel' },
              { stat: '∞', label: "God's Love / L'Amour de Dieu" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: '#e8c44a', fontWeight: 700 }}>{s.stat}</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(232,213,183,0.6)', marginTop: '0.25rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(201,162,39,0.08)', border: '1px solid rgba(201,162,39,0.3)', borderRadius: '4px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🙏</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Your prayer has been received.</h3>
            <p style={{ color: 'rgba(232,213,183,0.7)', fontStyle: 'italic' }}>Votre prière a été reçue. Nous prions pour vous.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: 'rgba(15,23,41,0.6)', border: '1px solid rgba(201,162,39,0.2)', borderRadius: '4px', padding: '2.5rem' }}>
            <input type="hidden" name="form-name" value="prayer-request" />
            <input type="hidden" name="bot-field" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }} className="grid-cols-1 md:grid-cols-2">
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(201,162,39,0.8)', marginBottom: '0.4rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Name / Nom</label>
                <input name="name" value={fields.name} onChange={handleChange} placeholder="Your name" required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(201,162,39,0.8)', marginBottom: '0.4rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Email</label>
                <input name="email" type="email" value={fields.email} onChange={handleChange} placeholder="your@email.com" />
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(201,162,39,0.8)', marginBottom: '0.4rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Prayer Request / Demande de Prière</label>
              <textarea name="prayer" value={fields.prayer} onChange={handleChange} rows={5} placeholder="Share your prayer request... / Partagez votre demande de prière..." required style={{ resize: 'vertical' }} />
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button type="submit" className="btn-primary">Submit Prayer Request</button>
              <a href="#testimonies" className="btn-outline">Read Testimonies</a>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

function Testimonies() {
  const testimonies = [
    {
      name: 'Marie C.',
      en: 'God restored my family after years of separation. Through the prayers of this ministry, my marriage was healed and my children came back to the Lord.',
      fr: 'Dieu a restauré ma famille après des années de séparation. Par les prières de ce ministère, mon mariage a été guéri.',
    },
    {
      name: 'Jean-Pierre',
      en: 'I was lost in addiction and hopelessness. After attending a Bible study here, I surrendered my life to Christ and have never looked back.',
      fr: 'J\'étais perdu dans la dépendance et le désespoir. Après avoir assisté à une étude biblique ici, j\'ai donné ma vie à Christ.',
    },
    {
      name: 'Sophie L.',
      en: 'The teaching on spiritual warfare literally changed my life. I learned to fight with the Word of God and today I walk in true freedom.',
      fr: 'L\'enseignement sur la guerre spirituelle a littéralement changé ma vie. J\'ai appris à combattre avec la Parole de Dieu.',
    },
  ]

  const [fields, setFields] = useState({ name: '', testimony: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'testimony', ...fields }),
    })
    setSubmitted(true)
  }

  return (
    <section id="testimonies" style={{ padding: '6rem 1.5rem', background: '#0f1729' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.75rem' }}>Testimonies / Témoignages</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#f5e6b8', marginBottom: '0.5rem' }}>
            What God Has Done in Our Lives
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '0 auto' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {testimonies.map((t, i) => (
            <div key={i} className="card-church">
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, #c9a227, #e8c44a)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f1729', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ color: '#e8c44a', fontWeight: 600, fontSize: '0.95rem' }}>{t.name}</div>
                  <div style={{ color: 'rgba(201,162,39,0.5)', fontSize: '0.75rem' }}>{'★★★★★'}</div>
                </div>
              </div>
              <p style={{ color: 'rgba(232,213,183,0.8)', lineHeight: 1.75, fontSize: '0.9rem', marginBottom: '0.75rem', fontStyle: 'italic' }}>"{t.en}"</p>
              <p style={{ color: 'rgba(201,162,39,0.55)', lineHeight: 1.7, fontSize: '0.82rem', fontStyle: 'italic' }}>« {t.fr} »</p>
            </div>
          ))}
        </div>

        {/* Submit Testimony Form */}
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#f5e6b8', textAlign: 'center', marginBottom: '0.5rem' }}>
            Share Your Testimony
          </h3>
          <p style={{ textAlign: 'center', color: 'rgba(201,162,39,0.7)', fontStyle: 'italic', marginBottom: '2rem', fontSize: '0.95rem' }}>
            Partagez votre témoignage
          </p>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '2rem', background: 'rgba(201,162,39,0.08)', border: '1px solid rgba(201,162,39,0.3)', borderRadius: '4px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>✨</div>
              <p style={{ color: '#e8c44a', fontFamily: "'Playfair Display', serif", fontSize: '1.2rem' }}>Thank you for sharing!</p>
              <p style={{ color: 'rgba(232,213,183,0.6)', fontSize: '0.9rem' }}>Merci d'avoir partagé votre témoignage.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: 'rgba(26,37,64,0.8)', border: '1px solid rgba(201,162,39,0.2)', borderRadius: '4px', padding: '2rem' }}>
              <input type="hidden" name="form-name" value="testimony" />
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(201,162,39,0.8)', marginBottom: '0.4rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Your Name / Votre Nom</label>
                <input name="name" value={fields.name} onChange={handleChange} placeholder="Name / Nom" required />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(201,162,39,0.8)', marginBottom: '0.4rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Your Testimony / Votre Témoignage</label>
                <textarea name="testimony" value={fields.testimony} onChange={handleChange} rows={5} placeholder="Share what God has done in your life... / Partagez ce que Dieu a fait dans votre vie..." required style={{ resize: 'vertical' }} />
              </div>
              <button type="submit" className="btn-primary">Submit Testimony / Envoyer</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Leadership() {
  const youthLeaders = ['Joseph B Zener', 'Ambroise Ntambwe', 'Cody Bossio', 'Junior Tshialango', 'Freddy', 'Obed Munanga', 'Ygonie Kabongo', 'Benedict Ngombe']

  return (
    <section style={{ padding: '6rem 1.5rem', background: '#1a2540' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.75rem' }}>Leadership</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#f5e6b8', marginBottom: '0.5rem' }}>
            Our Pastoral Team
          </h2>
          <p style={{ fontFamily: "'Playfair Display', serif", color: 'rgba(201,162,39,0.65)', fontStyle: 'italic', marginBottom: '1rem' }}>Notre Équipe Pastorale</p>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '0 auto' }} />
        </div>

        {/* Senior Pastors */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { role: 'Senior Pastor', fr_role: 'Pasteur Principal', name: 'Pastor Alpha Ntumba' },
            { role: 'Teaching Pastor', fr_role: 'Pasteur Enseignant', name: 'Pastor Didier Mpeti' },
          ].map((p, i) => (
            <div key={i} className="card-church" style={{ textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #c9a227, #e8c44a)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', color: '#0f1729' }}>
                ✝
              </div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.25rem' }}>{p.role}</div>
              <div style={{ fontSize: '0.68rem', color: 'rgba(201,162,39,0.55)', fontStyle: 'italic', marginBottom: '0.5rem' }}>{p.fr_role}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: '#f5e6b8' }}>{p.name}</h3>
            </div>
          ))}
        </div>

        {/* Youth Leaders */}
        <div style={{ background: 'rgba(15,23,41,0.5)', border: '1px solid rgba(201,162,39,0.15)', borderRadius: '4px', padding: '2rem' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1.3rem', marginBottom: '0.25rem', textAlign: 'center' }}>Youth Leaders</h3>
          <p style={{ color: 'rgba(201,162,39,0.55)', fontStyle: 'italic', fontSize: '0.85rem', textAlign: 'center', marginBottom: '1.5rem' }}>Responsables de la Jeunesse</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            {youthLeaders.map((name, i) => (
              <span key={i} style={{ background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.25)', borderRadius: '2px', padding: '0.4rem 0.9rem', fontSize: '0.85rem', color: 'rgba(232,213,183,0.8)' }}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceTimes() {
  const services = [
    { day: 'Wednesday', fr: 'Mercredi', type: 'Bible Study / Étude Biblique', time: '6:30 PM – 8:30 PM' },
    { day: 'Saturday', fr: 'Samedi', type: 'Baptism Teaching / Enseignement du Baptême', time: '9:00 AM – 12:30 PM' },
    { day: 'Saturday', fr: 'Samedi', type: 'Service / Culte', time: '6:30 PM – 8:30 PM' },
    { day: 'Sunday', fr: 'Dimanche', type: 'Main Service / Culte Principal', time: '10:00 AM – 12:30 PM' },
  ]

  return (
    <section id="services" style={{ padding: '6rem 1.5rem', background: '#0f1729' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.75rem' }}>Services</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#f5e6b8', marginBottom: '0.5rem' }}>
            Join Us in Worship
          </h2>
          <p style={{ fontFamily: "'Playfair Display', serif", color: 'rgba(201,162,39,0.65)', fontStyle: 'italic', marginBottom: '1rem' }}>Rejoignez-nous dans l'Adoration</p>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '0 auto 0.75rem' }} />
          <p style={{ color: 'rgba(201,162,39,0.7)', fontSize: '0.85rem', letterSpacing: '0.05em' }}>🌐 Online & In-Person / En ligne et en présentiel</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {services.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(26,37,64,0.7)', border: '1px solid rgba(201,162,39,0.15)', borderRadius: '4px', padding: '1.25rem 1.75rem', flexWrap: 'wrap' }}>
              <div style={{ minWidth: '90px' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1rem', fontWeight: 600 }}>{s.day}</div>
                <div style={{ color: 'rgba(201,162,39,0.55)', fontSize: '0.75rem', fontStyle: 'italic' }}>{s.fr}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: '#f5e6b8', fontSize: '0.95rem' }}>{s.type}</div>
              </div>
              <div style={{ background: 'rgba(201,162,39,0.12)', border: '1px solid rgba(201,162,39,0.25)', borderRadius: '2px', padding: '0.3rem 0.8rem', color: '#e8c44a', fontSize: '0.85rem', fontWeight: 500, whiteSpace: 'nowrap' }}>
                {s.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactDonation() {
  const [newsletter, setNewsletter] = useState({ email: '' })
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'newsletter', ...newsletter }),
    })
    setNewsletterSubmitted(true)
  }

  return (
    <section id="contact" style={{ padding: '6rem 1.5rem', background: '#1a2540' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a227', marginBottom: '0.75rem' }}>Contact & Give</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#f5e6b8' }}>
            Connect With Us / Contactez-Nous
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #c9a227, transparent)', margin: '1rem auto 0' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Contact Info */}
          <div className="card-church">
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1.3rem', marginBottom: '1.5rem' }}>Contact Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#c9a227', fontSize: '1.1rem' }}>📧</span>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(201,162,39,0.6)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem' }}>Email</div>
                  <a href="mailto:didier.mpeti@jesuslebonberger.org" style={{ color: 'rgba(232,213,183,0.85)', textDecoration: 'none', fontSize: '0.9rem' }}>didier.mpeti@jesuslebonberger.org</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#c9a227', fontSize: '1.1rem' }}>📞</span>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(201,162,39,0.6)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem' }}>Phone / Téléphone</div>
                  <a href="tel:8173534908" style={{ color: 'rgba(232,213,183,0.85)', textDecoration: 'none', fontSize: '0.9rem' }}>817-353-4908</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#c9a227', fontSize: '1.1rem' }}>📍</span>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(201,162,39,0.6)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem' }}>Address / Adresse</div>
                  <p style={{ color: 'rgba(232,213,183,0.85)', margin: 0, fontSize: '0.9rem', lineHeight: 1.5 }}>221 N Dooley Street<br />Grapevine, TX 76051</p>
                </div>
              </div>
            </div>
          </div>

          {/* Giving */}
          <div className="card-church">
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1.3rem', marginBottom: '0.25rem' }}>Support the Ministry</h3>
            <p style={{ color: 'rgba(201,162,39,0.55)', fontStyle: 'italic', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Soutenir le Ministère</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { name: 'Cash App', handle: '$JesusLeBonBerger', icon: '💵' },
                { name: 'Venmo', handle: '@JesusLeBonBerger', icon: '💙' },
                { name: 'Zelle', handle: '@Jesuslebonberger', icon: '⚡' },
              ].map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(15,23,41,0.5)', border: '1px solid rgba(201,162,39,0.15)', borderRadius: '2px', padding: '0.75rem 1rem' }}>
                  <span style={{ fontSize: '1.3rem' }}>{d.icon}</span>
                  <div>
                    <div style={{ color: '#e8c44a', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{d.name}</div>
                    <div style={{ color: 'rgba(232,213,183,0.8)', fontSize: '0.9rem', fontWeight: 500 }}>{d.handle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* YouTube + Social */}
          <div className="card-church">
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1.3rem', marginBottom: '1.5rem' }}>Follow Us / Suivez-Nous</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="https://youtube.com/@jesuslebonberger5394" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,0,0,0.08)', border: '1px solid rgba(255,80,80,0.2)', borderRadius: '2px', padding: '0.75rem 1rem', textDecoration: 'none', transition: 'background 0.2s' }}>
                <span style={{ fontSize: '1.5rem' }}>▶</span>
                <div>
                  <div style={{ color: '#ff8080', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>YouTube</div>
                  <div style={{ color: 'rgba(232,213,183,0.8)', fontSize: '0.85rem' }}>@jesuslebonberger5394</div>
                </div>
              </a>
              <a href="https://instagram.com/jlbbchurch" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(225,48,108,0.08)', border: '1px solid rgba(225,48,108,0.2)', borderRadius: '2px', padding: '0.75rem 1rem', textDecoration: 'none' }}>
                <span style={{ fontSize: '1.3rem' }}>📸</span>
                <div>
                  <div style={{ color: '#f06292', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Instagram</div>
                  <div style={{ color: 'rgba(232,213,183,0.8)', fontSize: '0.85rem' }}>@jlbbchurch</div>
                </div>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(66,103,178,0.1)', border: '1px solid rgba(66,103,178,0.25)', borderRadius: '2px', padding: '0.75rem 1rem', textDecoration: 'none' }}>
                <span style={{ fontSize: '1.3rem' }}>f</span>
                <div>
                  <div style={{ color: '#7b9fd4', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Facebook</div>
                  <div style={{ color: 'rgba(232,213,183,0.8)', fontSize: '0.85rem' }}>Jesus Le Bon Berger</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#f5e6b8', fontSize: '1.4rem', marginBottom: '0.5rem' }}>Stay Connected / Restez Connecté</h3>
          <p style={{ color: 'rgba(232,213,183,0.6)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Subscribe to receive updates, teachings, and prayer reminders.</p>
          {newsletterSubmitted ? (
            <p style={{ color: '#e8c44a', fontStyle: 'italic' }}>Thank you for subscribing! / Merci pour votre inscription !</p>
          ) : (
            <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', gap: '0.75rem', maxWidth: '480px', margin: '0 auto', flexWrap: 'wrap' }}>
              <input type="hidden" name="form-name" value="newsletter" />
              <input
                type="email"
                name="email"
                value={newsletter.email}
                onChange={e => setNewsletter({ email: e.target.value })}
                placeholder="your@email.com"
                required
                style={{ flex: 1, minWidth: '220px' }}
              />
              <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const navLinks = [
    ['About', '#about'], ['Teachings', '#teachings'], ['Spiritual Warfare', '#spiritual-warfare'],
    ['Testimonies', '#testimonies'], ['Services', '#services'], ['Prayer Request', '#prayer'],
    ['Contact Us', '#contact'], ['Prayer Group', '#prayer'], ['Bible Studies', '#teachings'],
  ]

  return (
    <footer style={{ background: '#080e1a', borderTop: '1px solid rgba(201,162,39,0.2)', padding: '4rem 1.5rem 2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <img src="/church-logo.png" alt="Jesus le Bon Berger" style={{ height: '44px', width: '44px', objectFit: 'contain', borderRadius: '50%' }} />
              <span style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1rem', fontWeight: 600 }}>Jesus le Bon Berger</span>
            </div>
            <p style={{ color: 'rgba(232,213,183,0.6)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '0.5rem' }}>
              Guiding souls toward the divine light.
            </p>
            <p style={{ color: 'rgba(201,162,39,0.5)', fontSize: '0.82rem', fontStyle: 'italic' }}>
              Guider les âmes vers la lumière divine.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.05em' }}>Navigation</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {navLinks.map(([label, href]) => (
                <a key={label} href={href} style={{ color: 'rgba(232,213,183,0.6)', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#e8c44a')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(232,213,183,0.6)')}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#e8c44a', fontSize: '1rem', marginBottom: '1rem' }}>Follow Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href="https://youtube.com/@jesuslebonberger5394" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(232,213,183,0.6)', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span>▶</span> YouTube
              </a>
              <a href="https://instagram.com/jlbbchurch" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(232,213,183,0.6)', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span>📸</span> Instagram — @jlbbchurch
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(232,213,183,0.6)', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span>f</span> Facebook — Jesus Le Bon Berger
              </a>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'rgba(201,162,39,0.6)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>Contact</div>
              <a href="mailto:didier.mpeti@jesuslebonberger.org" style={{ color: 'rgba(232,213,183,0.6)', textDecoration: 'none', fontSize: '0.82rem' }}>didier.mpeti@jesuslebonberger.org</a>
              <br />
              <a href="tel:8173534908" style={{ color: 'rgba(232,213,183,0.6)', textDecoration: 'none', fontSize: '0.82rem' }}>817-353-4908</a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(201,162,39,0.1)', paddingTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: 'rgba(232,213,183,0.4)', fontSize: '0.78rem' }}>
            © 2026 Jesus le Bon Berger Ministry. All rights reserved. &nbsp;·&nbsp; Jesus-lebon-berger.com
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function ChurchHome() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Header />
      <Hero />
      <Mission />
      <SpiritualWarfare />
      <Teachings />
      <PrayerRequest />
      <Testimonies />
      <Leadership />
      <ServiceTimes />
      <ContactDonation />
      <Footer />
    </div>
  )
}
