import { useState } from 'react'
import EligibilityForm from './components/EligibilityForm'
import ResultCard from './components/ResultCard'
import schemes from './data/schemes.json'
import { matchSchemes } from './utils/matchSchemes'

export default function App() {
  const [results, setResults] = useState(null)

  function handleSubmit(profile) {
    const matched = matchSchemes(schemes, profile)
    setResults(matched)
    setTimeout(() => {
      document.getElementById('results-anchor')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header__eyebrow">Scholarship &amp; Scheme Finder</div>
        <h1 className="header__title">
          Find what you're <em>entitled</em> to
        </h1>
        <p className="header__motto">
          No student misses an opportunity they were entitled to. Answer a few questions,
          get a filtered list of scholarships you can actually apply for.
        </p>
      </header>

      <main className="main">
        <EligibilityForm onSubmit={handleSubmit} />

        <div id="results-anchor" />

        {results && (
          <section className="results">
            <div className="results__header">
              <span className="results__count">
                {results.length} {results.length === 1 ? 'match' : 'matches'} found
              </span>
              <button className="results__reset" onClick={() => setResults(null)}>
                Edit answers
              </button>
            </div>

            {results.length === 0 ? (
              <div className="empty-state">
                No matching schemes in our current database for this profile.
                More schemes are added regularly — check back, or widen your search.
              </div>
            ) : (
              results.map((scheme) => <ResultCard key={scheme.id} scheme={scheme} />)
            )}
          </section>
        )}
      </main>

      <footer className="footer">
        Data is curated for demo purposes — always verify deadlines and amounts on the official
        application link before applying.
      </footer>
    </div>
  )
}
