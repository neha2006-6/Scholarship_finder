import { daysUntil } from '../utils/matchSchemes'

export default function ResultCard({ scheme }) {
  const days = daysUntil(scheme.deadline)
  const urgent = days <= 14 && days >= 0
  const deadlineText = days < 0 ? 'Deadline passed' : days === 0 ? 'Closes today' : `${days} days left`

  return (
    <div className="scheme-card">
      <div className="scheme-card__main">
        <div className="scheme-card__provider">{scheme.provider}</div>
        <h3 className="scheme-card__name">{scheme.name}</h3>
        <p className="scheme-card__desc">{scheme.description}</p>

        <div className="scheme-card__tags">
          {scheme.reasons.map((reason) => (
            <span className="tag" key={reason}>✓ {reason}</span>
          ))}
        </div>

        <div className="scheme-card__footer">
          <span className="scheme-card__amount">{scheme.benefit_amount}</span>
          <a
            className="apply-link"
            href={scheme.application_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply →
          </a>
        </div>
      </div>

      <div className="scheme-card__stub">
        <div className="scheme-card__deadline-label">Deadline</div>
        <div className="scheme-card__deadline-date">
          {new Date(scheme.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
        </div>
        <div className={`scheme-card__deadline-days ${urgent ? 'urgent' : ''}`}>
          {deadlineText}
        </div>
      </div>
    </div>
  )
}
