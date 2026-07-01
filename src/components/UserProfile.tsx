
import React, { useState } from 'react'

interface UserProfileState {
  name: string
  age: number
  email: string
}

const initialState: UserProfileState = {
  name: '',
  age: 0,
  email: ''
}

const UserProfile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfileState>(initialState)
  const [errors, setErrors] = useState<{ name?: string; age?: string; email?: string }>({})

  const updateName = (name: string) => {
    setProfile(prev => ({ ...prev, name }))
    if (!name.trim()) setErrors(prev => ({ ...prev, name: 'Name is required' }))
    else setErrors(prev => ({ ...prev, name: undefined }))
  }

  const updateAge = (ageStr: string) => {
    const age = Number(ageStr)
    setProfile(prev => ({ ...prev, age: Number.isNaN(age) ? 0 : age }))
    if (Number.isNaN(age) || age < 0) setErrors(prev => ({ ...prev, age: 'Enter a valid non-negative age' }))
    else setErrors(prev => ({ ...prev, age: undefined }))
  }

  const updateEmail = (email: string) => {
    setProfile(prev => ({ ...prev, email }))
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!ok) setErrors(prev => ({ ...prev, email: 'Enter a valid email' }))
    else setErrors(prev => ({ ...prev, email: undefined }))
  }

  const isValid = !errors.name && !errors.age && !errors.email && profile.name.trim() !== '' && profile.email.trim() !== ''

  const handleSave = () => {
    if (!isValid) return
    // For now just log — replace with API call or parent callback as needed
    console.log('Saved profile:', profile)
    alert('Profile saved')
  }

  const handleReset = () => {
    setProfile(initialState)
    setErrors({})
  }

  return (
    <div>
      <h2>User Profile</h2>

      <div>
        <label>Name</label>
        <input
          type="text"
          placeholder="Name"
          value={profile.name}
          onChange={e => updateName(e.target.value)}
        />
        {errors.name && <div style={{ color: 'red' }}>{errors.name}</div>}
      </div>

      <div>
        <label>Age</label>
        <input
          type="number"
          min={0}
          value={profile.age}
          onChange={e => updateAge(e.target.value)}
        />
        {errors.age && <div style={{ color: 'red' }}>{errors.age}</div>}
      </div>

      <div>
        <label>Email</label>
        <input
          type="email"
          placeholder="Email"
          value={profile.email}
          onChange={e => updateEmail(e.target.value)}
        />
        {errors.email && <div style={{ color: 'red' }}>{errors.email}</div>}
      </div>

      <div style={{ marginTop: 8 }}>
        <button onClick={handleSave} disabled={!isValid}>
          Save
        </button>
        <button onClick={handleReset} style={{ marginLeft: 8 }}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default UserProfile