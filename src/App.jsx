
import { useState } from 'react'
import './App.css'
import celebrities from './celebrities'
import CelebrityProfile from './CelebrityProfile'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCelebrity, setSelectedCelebrity] = useState(null)

  const categories = [
    {
      title: 'Health Updates',
      description: 'Verified health and welfare updates about entertainers.',
      icon: '✚',
    },
    {
      title: 'Living Legends',
      description: 'Discover and celebrate veteran Nigerian entertainers.',
      icon: '★',
    },
    {
      title: 'Legacies',
      description: 'Remember the lives, careers and contributions of legends.',
      icon: '◈',
    },
    {
      title: 'Latest Updates',
      description: 'Stay informed with the latest verified entertainment news.',
      icon: '↗',
    },
  ]

  const filteredCelebrities = celebrities.filter((celebrity) => {
    const search = searchTerm.toLowerCase().trim()

    return (
      celebrity.name.toLowerCase().includes(search) ||
      celebrity.stageName.toLowerCase().includes(search) ||
      celebrity.profession.toLowerCase().includes(search) ||
      celebrity.sector.toLowerCase().includes(search) ||
      celebrity.sport?.toLowerCase().includes(search)
    )
  })

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand">
          CELEBRITIES
          <span>INFO UPDATE</span>
        </a>

       <nav>
  <a
    href="#home"
    onClick={() => {
      setSelectedCelebrity(null)
      setSearchTerm('')
    }}
  >
    Home
  </a>

  <a
    href="#explore"
    onClick={() => {
      setSelectedCelebrity(null)
      setSearchTerm('')
    }}
  >
    Explore
  </a>

  <a
    href="#about"
    onClick={() => {
      setSelectedCelebrity(null)
      setSearchTerm('')
    }}
  >
    About
  </a>
</nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="eyebrow">NIGERIAN ENTERTAINMENT INFORMATION HUB</p>

          <h1>
            Celebrating their stories.
            <br />
            Preserving their legacies.
          </h1>

          <p className="hero-text">
            Reliable information about the people who shape Nigerian
            entertainment — their lives, careers and stories.
          </p>

          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search celebrities..."
              aria-label="Search celebrities"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setSelectedCelebrity(null)
              }}
            />
            <button
              type="button"
              onClick={() => setSearchTerm(searchTerm.trim())}
            >
              Search
            </button>
          </div>

          {searchTerm.trim() !== '' && !selectedCelebrity && (
            <div className="search-results">
              <h2>Search Results</h2>

              {filteredCelebrities.length > 0 ? (
                <div className="results-grid">
                  {filteredCelebrities.map((celebrity) => (
                    <button
                      className="result-card"
                      key={celebrity.id}
                      type="button"
                      onClick={() => setSelectedCelebrity(celebrity)}
                    >
                      <h3>{celebrity.stageName}</h3>
                      <p>{celebrity.profession}</p>
                      <span>{celebrity.sector}</span>
                      <small>View profile →</small>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="no-results">
                  No matching celebrities found. Try another name or profession.
                </p>
              )}
            </div>
          )}
        </section>

        {selectedCelebrity && (
          <CelebrityProfile
            celebrity={selectedCelebrity}
            onBack={() => setSelectedCelebrity(null)}
          />
        )}

        <section className="explore" id="explore">
          <div className="section-heading">
            <p className="eyebrow">DISCOVER</p>
            <h2>Explore Information</h2>
            <p>Stories, updates and records worth preserving.</p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.title}>
                <div className="category-icon">{category.icon}</div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <a href="#about">
                  Explore <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <p className="eyebrow">OUR PURPOSE</p>
          <h2>Every story deserves to be remembered.</h2>
          <p>
            CELEBRITIES – Info Update is an information platform
            dedicated to documenting Nigerian entertainers, sharing
            verified updates and preserving their contributions
            to the entertainment industry.
          </p>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} CELEBRITIES – Info Update</p>
        <p>Nigerian Entertainment Information Hub</p>
      </footer>
    </div>
  )
}

export default App
