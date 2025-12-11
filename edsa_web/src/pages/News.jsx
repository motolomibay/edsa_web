const featured = {
  title: 'EDSA launches national oral-health pledge',
  date: 'December 05, 2025',
  summary:
    'Dental students across Ethiopia committed to hosting 50 preventive-care caravans in 2026, partnering with regional health bureaus to reach low-resource clinics.',
  image: 'https://via.placeholder.com/640x360/1d8eff/ffffff?text=Dental+News',
}

const newsroom = [
  {
    title: 'New simulation lab opens in Addis',
    date: 'Nov 28, 2025',
    excerpt:
      'The refurbished skills center adds digital impression scanners and intraoral cameras for pre-clinical training.',
  },
  {
    title: 'EDSA mentors 400+ grade-schoolers',
    date: 'Nov 20, 2025',
    excerpt:
      'The Smile Saturday program doubled participation by introducing Amharic and Afan Oromo oral-hygiene demos.',
  },
  {
    title: 'Rural fluoride program expands north',
    date: 'Nov 02, 2025',
    excerpt:
      'Students will rotate through Gondar and Mekelle clinics to deliver fluoride varnish and data-backed education.',
  },
  {
    title: 'Digital dentistry mini-residency',
    date: 'Oct 16, 2025',
    excerpt:
      'A five-week series pairs CAD/CAM workflows with chairside milling demos led by alumni prosthodontists.',
  },
  {
    title: 'EDSA Smile Summit call for abstracts',
    date: 'Oct 03, 2025',
    excerpt:
      'Themes include oral oncology, pediatric prevention, and community-based research partnerships.',
  },
]

function News() {
  return (
    <section>
      <div className="page-section">
        <h2 className="section-title">Latest headline</h2>
        <article className="news-feature">
          <img src={featured.image} alt="Featured news" />
          <div>
            <p className="tag">{featured.date}</p>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <button type="button" className="primary-link">
              Read full story
            </button>
          </div>
        </article>
      </div>

      <div className="page-section">
        <h2 className="section-title">Newsroom</h2>
        <div className="news-grid">
          {newsroom.map((story) => (
            <article key={story.title} className="news-card">
              <p className="tag">{story.date}</p>
              <h4>{story.title}</h4>
              <p>{story.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default News
