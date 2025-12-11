import edsaLogo from '../assets/img/edsa-logo.png'

const highlightCards = [
  {
    title: 'Clinical Mastery',
    detail:
      'Simulation labs covering restorative dentistry, endodontics, and implant workflows.',
  },
  {
    title: 'Community Smiles',
    detail:
      'Mobile oral-health caravans delivering prevention and fluoride varnish in rural towns.',
  },
  {
    title: 'Career Pathways',
    detail:
      'Mentorship from Ethiopian and diaspora dentists across hospitals, startups, and NGOs.',
  },
]

const initiativeCards = [
  {
    title: 'Smile Clinics',
    description:
      'Pop-up treatment days pairing junior students with faculty to triage underserved patients.',
  },
  {
    title: 'Research Pods',
    description:
      'Evidence-based dentistry teams publishing briefs on oral cancer screening and prevention.',
  },
  {
    title: 'Policy Forum',
    description:
      'Monthly roundtables aligning dental students with national oral-health strategies.',
  },
]

function Home() {
  return (
    <section>
      <div className="hero">
        <div>
          <p className="tag">Welcome to EDSA</p>
          <img src={edsaLogo} alt="Ethiopian Dental Student Association logo" className="hero-logo" />
          <h1>Ethiopian Dental Student Association</h1>
          <p>
            EDSA unites dental students across Ethiopia to widen access to oral
            healthcare, elevate clinical excellence, and champion preventive
            dentistry. We connect future dentists with faculty mentors,
            community partners, and the advocacy tools required to keep the
            nation smiling.
          </p>
        </div>
        <div className="hero-card">
          <h3>What&apos;s new</h3>
          <p>
            Applications are open for the 2026 BrightSmile Fellowship focused on
            preventive dentistry innovation. Fellows pilot chairside education
            kits and present at the annual EDSA Smile Summit.
          </p>
        </div>
        <div className="hero-card">
          <h3>Be part of the momentum</h3>
          <p>
            Join one of 12 student squads coordinating oral-cancer screenings,
            fluoride varnish drives, and tele-dentistry pilots across campuses.
          </p>
        </div>
      </div>

      <div className="page-section">
        <h2 className="section-title">Why dental students choose EDSA</h2>
        <div className="card-grid">
          {highlightCards.map((card) => (
            <article key={card.title} className="info-card">
              <h4>{card.title}</h4>
              <p>{card.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="page-section">
        <h2 className="section-title">Signature initiatives</h2>
        <div className="card-grid">
          {initiativeCards.map((card) => (
            <article key={card.title} className="info-card">
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Home
