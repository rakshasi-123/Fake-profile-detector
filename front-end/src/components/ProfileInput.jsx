import { useState } from 'react'

function ProfileInput({ onAnalyze, isAnalyzing }) {
  const [formData, setFormData] = useState({
    profile_pic: true,
    nums_length_username: 0.2,
    fullname_words: 2,
    description_length: 50,
    external_URL: false,
    private: false,
    posts: 10,
    followers: 200,
    follows: 300,
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onAnalyze({
      profile_pic: formData.profile_pic ? 1 : 0,
      nums_length_username: parseFloat(formData.nums_length_username),
      fullname_words: parseInt(formData.fullname_words),
      description_length: parseInt(formData.description_length),
      external_URL: formData.external_URL ? 1 : 0,
      private: formData.private ? 1 : 0,
      posts: parseInt(formData.posts),
      followers: parseInt(formData.followers),
      follows: parseInt(formData.follows),
    })
  }

  return (
    <div className="profile-input-container">
      <h2>Analyze Profile</h2>
      <form className="profile-input-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Toggles Row */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={formData.profile_pic}
              onChange={(e) => handleChange('profile_pic', e.target.checked)}
            />
            Has Profile Picture
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={formData.external_URL}
              onChange={(e) => handleChange('external_URL', e.target.checked)}
            />
            Has External URL
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={formData.private}
              onChange={(e) => handleChange('private', e.target.checked)}
            />
            Private Account
          </label>
        </div>

        {/* Number Inputs Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>Followers</label>
            <input
              type="number"
              className="profile-input"
              min="0"
              value={formData.followers}
              onChange={(e) => handleChange('followers', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>Following</label>
            <input
              type="number"
              className="profile-input"
              min="0"
              value={formData.follows}
              onChange={(e) => handleChange('follows', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>Posts</label>
            <input
              type="number"
              className="profile-input"
              min="0"
              value={formData.posts}
              onChange={(e) => handleChange('posts', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>Full Name Words</label>
            <input
              type="number"
              className="profile-input"
              min="0"
              max="5"
              value={formData.fullname_words}
              onChange={(e) => handleChange('fullname_words', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>Bio Length</label>
            <input
              type="number"
              className="profile-input"
              min="0"
              max="500"
              value={formData.description_length}
              onChange={(e) => handleChange('description_length', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>Numbers in Username</label>
            <input
              type="number"
              className="profile-input"
              min="0"
              max="1"
              step="0.1"
              value={formData.nums_length_username}
              onChange={(e) => handleChange('nums_length_username', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <button
          type="submit"
          className="analyze-btn"
          disabled={isAnalyzing}
        >
          {isAnalyzing ? 'Analyzing...' : 'Analyze Profile'}
        </button>
      </form>
    </div>
  )
}

export default ProfileInput
