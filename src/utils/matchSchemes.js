// Returns matched schemes with the specific reasons ("why you qualify") attached.
// A student is shown a scheme only if EVERY eligibility axis passes.
export function matchSchemes(schemes, profile) {
  const results = []

  for (const scheme of schemes) {
    const e = scheme.eligibility
    const reasons = []
    let eligible = true

    // Income
    if (e.max_income != null) {
      if (profile.income <= e.max_income) {
        reasons.push(`Income under ₹${formatINR(e.max_income)}`)
      } else {
        eligible = false
      }
    }

    // Category
    if (e.categories && !e.categories.includes('All') && profile.category) {
      if (e.categories.includes(profile.category)) {
        reasons.push(`${profile.category} category`)
      } else {
        eligible = false
      }
    }

    // State
    if (e.states && !e.states.includes('All India') && profile.state) {
      if (e.states.includes(profile.state)) {
        reasons.push(`${profile.state} resident`)
      } else {
        eligible = false
      }
    }

    // Education level
    if (e.education_levels && !e.education_levels.includes('All') && profile.educationLevel) {
      if (e.education_levels.includes(profile.educationLevel)) {
        reasons.push(`${profile.educationLevel} student`)
      } else {
        eligible = false
      }
    }

    // Course type
    if (e.course_types && !e.course_types.includes('All') && profile.courseType) {
      if (e.course_types.includes(profile.courseType)) {
        reasons.push(`${profile.courseType} course`)
      } else {
        eligible = false
      }
    }

    // Gender
    if (e.gender && e.gender !== 'All' && profile.gender) {
      if (e.gender === profile.gender) {
        reasons.push(`${profile.gender} applicant`)
      } else {
        eligible = false
      }
    }

    // Disability
    if (e.disability === 'required' && !profile.disability) {
      eligible = false
    }
    if (e.disability === 'required' && profile.disability) {
      reasons.push('Disability certificate (40%+)')
    }

    if (eligible) {
      results.push({ ...scheme, reasons })
    }
  }

  // Soonest deadline first
  return results.sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
}

export function formatINR(num) {
  return new Intl.NumberFormat('en-IN').format(num)
}

export function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}
