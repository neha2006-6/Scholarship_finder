import { useState } from 'react'

const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS', 'Minority']
const STATES = [
  'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Delhi', 'Uttar Pradesh',
  'Kerala', 'West Bengal', 'Gujarat', 'Rajasthan', 'Telangana',
  'Andhra Pradesh', 'Bihar', 'Other',
]
const EDUCATION_LEVELS = ['Class 9', 'Class 10', 'Class 11', 'Class 12', 'Diploma', 'UG', 'PG', 'PhD']
const COURSE_TYPES = ['All', 'Engineering', 'Medical', 'Science', 'Arts', 'Technical', 'Professional']
const GENDERS = ['Female', 'Male', 'Other']

export default function EligibilityForm({ onSubmit }) {
  const [form, setForm] = useState({
    income: '',
    category: 'General',
    state: 'Karnataka',
    educationLevel: 'UG',
    courseType: 'All',
    gender: 'Female',
    disability: false,
  })

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({
      ...form,
      income: Number(form.income) || 0,
    })
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="field">
        <label className="field__label" htmlFor="income">
          <span className="field__number">01</span> Annual family income
        </label>
        <input
          id="income"
          className="field__input"
          type="number"
          inputMode="numeric"
          placeholder="e.g. 250000"
          value={form.income}
          onChange={(e) => update('income', e.target.value)}
          required
          min="0"
        />
        <p className="field__hint">In rupees, before deductions — as shown on your income certificate.</p>
      </div>

      <div className="field__row">
        <div className="field">
          <label className="field__label" htmlFor="category">
            <span className="field__number">02</span> Category
          </label>
          <select
            id="category"
            className="field__select"
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
          >
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="state">
            <span className="field__number">03</span> State
          </label>
          <select
            id="state"
            className="field__select"
            value={form.state}
            onChange={(e) => update('state', e.target.value)}
          >
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="field__row">
        <div className="field">
          <label className="field__label" htmlFor="educationLevel">
            <span className="field__number">04</span> Current level
          </label>
          <select
            id="educationLevel"
            className="field__select"
            value={form.educationLevel}
            onChange={(e) => update('educationLevel', e.target.value)}
          >
            {EDUCATION_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="courseType">
            <span className="field__number">05</span> Course type
          </label>
          <select
            id="courseType"
            className="field__select"
            value={form.courseType}
            onChange={(e) => update('courseType', e.target.value)}
          >
            {COURSE_TYPES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="gender">
          <span className="field__number">06</span> Gender
        </label>
        <select
          id="gender"
          className="field__select"
          value={form.gender}
          onChange={(e) => update('gender', e.target.value)}
        >
          {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="field">
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.disability}
            onChange={(e) => update('disability', e.target.checked)}
          />
          I have a disability certificate (40% or more)
        </label>
      </div>

      <button type="submit" className="submit-btn">Find my scholarships</button>
    </form>
  )
}
