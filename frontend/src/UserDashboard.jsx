
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const policeRanks = [
  'Inspector General of Police (IGP)',
  'Additional Inspector General of Police (Addl. IGP)',
  'Deputy Inspector General of Police (DIG)',
  'Additional Deputy Inspector General of Police (Addl. DIG)',
  'Superintendent of Police (SP)',
  'Additional Superintendent of Police (Addl. SP)',
  'Senior Assistant Superintendent of Police (Senior ASP)',
  'Assistant Superintendent of Police (ASP)',
  'Inspector',
  'Sub-Inspector (SI)',
  'Sergeant',
  'Assistant Sub-Inspector (ASI)',
  'Head Constable',
  'Nayek',
  'Constable',
  'Commissioner of Police',
  'Additional Commissioner of Police',
  'Joint Commissioner of Police',
  'Deputy Commissioner of Police (DC)',
  'Additional Deputy Commissioner of Police (Addl. DC)',
  'Assistant Commissioner of Police (AC)',
  'Officer-in-Charge (OC)',
  'Traffic Inspector',
  'Town Sub-Inspector (TSI)',
  'Assistant Town Sub-Inspector (ATSI)',
  'Other'
]

function getProfilePictureUrl(picture) {
  if (!picture) return ''
  if (picture.startsWith('http://') || picture.startsWith('https://')) return picture
  return picture.startsWith('/') ? `${API}${picture}` : `${API}/${picture}`
}

function formatDate(date) {
  if (!date) return 'Not provided'
  const value = new Date(date)
  return Number.isNaN(value.getTime()) ? 'Not provided' : value.toLocaleDateString()
}

function formatDateForInput(date) {
  if (!date) return ''
  const value = new Date(date)
  if (Number.isNaN(value.getTime())) return ''
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`
}

function UserAvatar({ picture, name, size = 45 }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [picture])

  const url = getProfilePictureUrl(picture)

  if (!url || failed) {
    return (
      <div style={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: '50%',
        background: '#e2e5e9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid #cbd0d6'
      }}>
        <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 24 24" fill="#737b85">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </svg>
      </div>
    )
  }

  return (
    <img
      src={url}
      alt={`${name || 'User'} profile`}
      onError={() => setFailed(true)}
      style={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: '50%',
        objectFit: 'cover',
        border: '1px solid #cbd0d6'
      }}
    />
  )
}

function PoliceBadge() {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 22,
      height: 22,
      borderRadius: '50%',
      background: '#173f73',
      color: '#fff',
      border: '2px solid #d6b45a',
      fontSize: 12,
      fontWeight: 'bold'
    }}>
      ★
    </span>
  )
}

function Icon({ type, size = 20 }) {
  const icons = {
    dashboard: {
      color: '#6478e8',
      path: 'M3 3h8v8H3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z'
    },
    posts: {
      color: '#4c9be8',
      path: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M7 8h10 M7 12h10 M7 16h6'
    },
    report: {
      color: '#e58b43',
      path: 'M12 3 2.5 20h19L12 3z M12 9v5 M12 17h.01'
    },
    police: {
      color: '#4388d7',
      path: 'M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6z M9 12l2 2 4-4'
    },
    emergency: {
      color: '#e35b65',
      path: 'M12 3v18 M3 12h18'
    },
    profile: {
      color: '#9a70d6',
      path: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-5 3-7 8-7s8 2 8 7'
    },
    logout: {
      color: '#e36b6b',
      path: 'M10 17l5-5-5-5 M15 12H3 M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6'
    },
    location: {
      color: '#e35b65',
      path: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'
    }
  }

  const icon = icons[type] || icons.dashboard

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={icon.color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d={icon.path} />
    </svg>
  )
}

function BookIcon({ isRead }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24"
      fill={isRead ? '#4c9be8' : 'none'}
      stroke="#4c9be8" strokeWidth="1.8">
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22V4.5Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
      {!isRead && <path d="M8 6h8M8 10h6" />}
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
      stroke="#4c9be8" strokeWidth="1.8">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
    </svg>
  )
}

function AttachmentIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="#4c9be8" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.4 11.1-8.9 8.9a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" />
    </svg>
  )
}

function GalleryIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="#9a70d6" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  )
}

function UserDashboard({ user }) {
  const navigate = useNavigate()
  const profilePictureInputRef = useRef(null)
  const fileInputRef = useRef(null)

  const [currentUser, setCurrentUser] = useState(() => {
    if (user) return user
    try {
      return JSON.parse(localStorage.getItem('crimeSheildUser')) || null
    } catch {
      return null
    }
  })

  const [activePage, setActivePage] = useState('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFeed, setActiveFeed] = useState('recent')
  const [posts, setPosts] = useState([])
  const [postText, setPostText] = useState('')
  const [location, setLocation] = useState('')
  const [files, setFiles] = useState([])
  const [gettingLocation, setGettingLocation] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [editProfileData, setEditProfileData] = useState({
    fullName: '',
    dob: '',
    address: '',
    policeStation: '',
    policeRank: ''
  })

  const [expandedPosts, setExpandedPosts] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [readingPost, setReadingPost] = useState('')
  const [sharingPost, setSharingPost] = useState('')
  const [deletingPost, setDeletingPost] = useState('')
  const [markingPost, setMarkingPost] = useState('')
  const [profileSaving, setProfileSaving] = useState(false)
  const [profilePictureUploading, setProfilePictureUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('crimeSheildTheme') === 'dark'
  )

  const isPolice = currentUser?.accountType === 'police'
  const currentUserId = currentUser?.id || currentUser?._id

  useEffect(() => {
    if (user) {
      setCurrentUser(user)
      localStorage.setItem('crimeSheildUser', JSON.stringify(user))
    }
  }, [user])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('crimeSheildUser', JSON.stringify(currentUser))
    }
  }, [currentUser])

  useEffect(() => {
    localStorage.setItem('crimeSheildTheme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    async function loadPosts() {
      if (!currentUserId) {
        setLoading(false)
        return
      }

      try {
        const response = await fetch(
          `${API}/api/reports?userId=${encodeURIComponent(currentUserId)}`
        )
        const data = await response.json()

        if (!response.ok) throw new Error(data.message || 'Could not load posts.')

        setPosts(Array.isArray(data) ? data : data.reports || [])
      } catch (err) {
        setError(err.message || 'Could not connect to the server.')
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [currentUserId])

  const myPosts = posts.filter(post => {
    const postUserId = post.user?._id || post.user
    return currentUserId && postUserId &&
      String(postUserId) === String(currentUserId)
  })

  const visiblePosts = activeFeed === 'my' ? myPosts : posts

  const colors = isDark
    ? {
        page: '#171717',
        sidebar: '#202020',
        card: '#292929',
        text: '#f5f5f5',
        muted: '#bbbbbb',
        border: '#444444',
        input: '#333333',
        soft: '#333333'
      }
    : {
        page: '#f4f6f9',
        sidebar: '#ffffff',
        card: '#ffffff',
        text: '#222222',
        muted: '#666666',
        border: '#e0e4e9',
        input: '#ffffff',
        soft: '#f5f6f8'
      }

  function changePage(page) {
    setActivePage(page)
    setMobileMenuOpen(false)
    setError('')
    setSuccess('')
  }

  function handleGetExactLocation() {
    setError('')
    setSuccess('')

    if (!navigator.geolocation) {
      setError('Your browser does not support location services.')
      return
    }

    const mapWindow = window.open('about:blank', '_blank')
    setGettingLocation(true)

    navigator.geolocation.getCurrentPosition(
      position => {
        const latitude = position.coords.latitude
        const longitude = position.coords.longitude
        const coordinates = `${latitude}, ${longitude}`

        setLocation(coordinates)
        setGettingLocation(false)

        const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`

        if (mapWindow && !mapWindow.closed) {
          mapWindow.location.href = mapsUrl
        } else {
          setError('Your location was filled in, but the Maps tab was blocked. Please allow pop-ups in your browser.')
        }

        setSuccess('Your exact coordinates have been added to Incident Location.')
      },
      locationError => {
        setGettingLocation(false)

        if (mapWindow && !mapWindow.closed) mapWindow.close()

        if (locationError.code === 1) {
          setError('Location permission was denied. Please allow location access in your browser and try again.')
        } else if (locationError.code === 2) {
          setError('Your current location could not be determined. Please try again.')
        } else if (locationError.code === 3) {
          setError('Location request timed out. Please try again.')
        } else {
          setError('Could not get your current location.')
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    )
  }

  function handleEditProfile() {
    setEditProfileData({
      fullName: currentUser?.fullName || '',
      dob: formatDateForInput(currentUser?.dob),
      address: currentUser?.address || '',
      policeStation: currentUser?.policeStation || '',
      policeRank: currentUser?.policeRank || ''
    })
    setShowEditProfile(true)
  }

  function handleEditProfileChange(event) {
    const { name, value } = event.target
    setEditProfileData(previous => ({ ...previous, [name]: value }))
  }

  async function handleSaveProfile(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!currentUserId) {
      setError('User information is missing. Please log in again.')
      return
    }

    if (!editProfileData.fullName.trim()) {
      setError('Please enter your full name.')
      return
    }

    if (isPolice && (!editProfileData.policeStation.trim() || !editProfileData.policeRank)) {
      setError('Please enter your police station and select your rank.')
      return
    }

    if (!isPolice && (!editProfileData.dob || !editProfileData.address.trim())) {
      setError('Please enter your date of birth and address.')
      return
    }

    const updatedFields = { fullName: editProfileData.fullName.trim() }

    if (isPolice) {
      updatedFields.policeStation = editProfileData.policeStation.trim()
      updatedFields.policeRank = editProfileData.policeRank
    } else {
      updatedFields.dob = editProfileData.dob
      updatedFields.address = editProfileData.address.trim()
    }

    setProfileSaving(true)

    try {
      const response = await fetch(`${API}/api/profile/${currentUserId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not update profile.')

      setCurrentUser(previous => ({
        ...previous,
        ...(data.user || data.updatedUser || {}),
        ...updatedFields
      }))

      setShowEditProfile(false)
      setSuccess('Your profile has been updated successfully!')
    } catch (err) {
      setError(err.message || 'Could not update profile.')
    } finally {
      setProfileSaving(false)
    }
  }

  async function handleProfilePictureChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setError('')
    setSuccess('')

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please select a JPG, JPEG, PNG or WEBP image.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Profile picture must be 5 MB or smaller.')
      event.target.value = ''
      return
    }

    setProfilePictureUploading(true)

    try {
      const formData = new FormData()
      formData.append('userId', currentUserId)
      formData.append('profilePicture', file)

      const response = await fetch(`${API}/api/profile-picture`, {
        method: 'POST',
        body: formData
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not upload picture.')

      setCurrentUser(previous => ({
        ...previous,
        profilePicture: data.profilePicture
      }))

      setPosts(previous => previous.map(post => {
        const postUserId = post.user?._id || post.user
        if (String(postUserId) !== String(currentUserId)) return post

        return {
          ...post,
          user: {
            ...(typeof post.user === 'object' ? post.user : {}),
            profilePicture: data.profilePicture
          }
        }
      }))

      setSuccess('Profile picture uploaded successfully!')
    } catch (err) {
      setError(err.message || 'Could not upload picture.')
    } finally {
      setProfilePictureUploading(false)
      event.target.value = ''
    }
  }

  function handleFileChange(event) {
    const selectedFiles = Array.from(event.target.files || [])

    if (selectedFiles.length > 10) {
      setError('You can attach a maximum of 10 files.')
      setFiles([])
      event.target.value = ''
      return
    }

    if (selectedFiles.some(file => file.size > 10 * 1024 * 1024)) {
      setError('Each file must be 10 MB or smaller.')
      setFiles([])
      event.target.value = ''
      return
    }

    setError('')
    setFiles(selectedFiles)
  }

  async function handlePost(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!currentUserId) {
      setError('User information is missing. Please log in again.')
      return
    }

    if (!postText.trim()) {
      setError(isPolice ? 'Please write your police post.' : 'Please describe the incident.')
      return
    }

    if (isPolice && (!currentUser.policeRank || !currentUser.policeStation)) {
      setError('Your police rank or station is missing. Please update your profile.')
      return
    }

    if (!isPolice && !location.trim()) {
      setError('Please enter the incident location.')
      return
    }

    setSubmitting(true)

    try {
      const formData = new FormData()
      formData.append('userId', currentUserId)
      formData.append('postType', isPolice ? 'policePost' : 'citizenReport')
      formData.append('location', isPolice ? currentUser.policeStation : location.trim())
      formData.append('description', postText.trim())
      files.forEach(file => formData.append('evidence', file))

      const response = await fetch(`${API}/api/reports`, {
        method: 'POST',
        body: formData
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not publish post.')

      setPosts(previous => [data.report || data, ...previous])
      setPostText('')
      setLocation('')
      setFiles([])
      if (fileInputRef.current) fileInputRef.current.value = ''

      setSuccess(isPolice
        ? 'Your police post has been published!'
        : 'Your report has been submitted!'
      )
    } catch (err) {
      setError(err.message || 'Could not connect to the server.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggleRead(post) {
    if (!currentUserId || readingPost === post._id) return

    setError('')
    setReadingPost(post._id)

    try {
      const response = await fetch(`${API}/api/reports/${post._id}/read`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUserId })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not update read status.')

      setPosts(previous => previous.map(item =>
        String(item._id) === String(post._id)
          ? {
              ...item,
              readCount: data.readCount,
              isReadByCurrentUser: data.isReadByCurrentUser
            }
          : item
      ))
    } catch (err) {
      setError(err.message || 'Could not update read status.')
    } finally {
      setReadingPost('')
    }
  }

  async function handleSharePost(post) {
    const postUrl = `${window.location.origin}${window.location.pathname}#post-${post._id}`
    setSharingPost(post._id)

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(postUrl)
      } else {
        window.prompt('Copy this post link:', postUrl)
      }
      setSuccess('Post link copied. You can now share it.')
    } catch {
      window.prompt('Copy this post link:', postUrl)
    } finally {
      setSharingPost('')
    }
  }

  async function handleDeletePost(post) {
    const postUserId = post.user?._id || post.user

    if (String(postUserId) !== String(currentUserId)) {
      setError('You can only delete your own posts.')
      return
    }

    if (!window.confirm('Are you sure you want to delete this post?')) return

    setDeletingPost(post._id)
    setError('')
    setSuccess('')

    try {
      const response = await fetch(`${API}/api/reports/${post._id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUserId })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not delete post.')

      setPosts(previous => previous.filter(item => item._id !== post._id))
      setSuccess('Post deleted successfully!')
    } catch (err) {
      setError(err.message || 'Could not delete post.')
    } finally {
      setDeletingPost('')
    }
  }

  async function handleMarkAction(reportId) {
    if (!isPolice || !currentUserId) return

    if (!window.confirm('Mark this report as Action Taken?')) return

    setMarkingPost(reportId)
    setError('')
    setSuccess('')

    try {
      const response = await fetch(`${API}/api/reports/${reportId}/action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ policeId: currentUserId })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not update report.')

      setPosts(previous => previous.map(post =>
        String(post._id) === String(reportId) ? data.report : post
      ))

      setSuccess('Report marked as Action Taken!')
    } catch (err) {
      setError(err.message || 'Could not update report.')
    } finally {
      setMarkingPost('')
    }
  }

  function handleLogout() {
    localStorage.removeItem('crimeSheildUser')
    setCurrentUser(null)
    navigate('/')
  }

  function toggleTheme() {
    setIsDark(previous => !previous)
  }

  const navItems = [
    { id: 'posts', label: 'Community Posts', icon: 'posts' },
    { id: 'police', label: 'Police Stations', icon: 'police' },
    { id: 'emergency', label: 'Emergency Numbers', icon: 'emergency' },
    { id: 'profile', label: 'My Profile', icon: 'profile' }
  ]

  const buttonStyle = {
    border: 'none',
    cursor: 'pointer',
    borderRadius: 8,
    padding: '12px 14px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    textAlign: 'left'
  }

  return (
    <div className={`dashboard-shell ${mobileMenuOpen ? 'mobile-menu-open' : ''}`} style={{
      minHeight: '100vh',
      background: colors.page,
      color: colors.text,
      display: 'flex',
      fontFamily: 'Arial, sans-serif'
    }}>

      {/* MOBILE SIDEBAR OVERLAY */}
      {mobileMenuOpen && (
        <button
          type="button"
          className="mobile-sidebar-overlay"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside className="dashboard-sidebar" style={{
        width: 270,
        minWidth: 270,
        background: colors.sidebar,
        borderRight: `1px solid ${colors.border}`,
        padding: '22px 16px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        boxSizing: 'border-box'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 13,
          padding: '0 8px 25px'
        }}>
          <img
            src="/logo.png"
            alt="Crime Sheild"
            style={{ width: 62, height: 62, objectFit: 'contain', flexShrink: 0 }}
            onError={event => { event.currentTarget.style.display = 'none' }}
          />
          <strong style={{
            fontSize: 21,
            fontFamily: '"Trebuchet MS", "Segoe UI", sans-serif',
            fontWeight: 900,
            letterSpacing: 1.2,
            lineHeight: 1.15,
            color: colors.text
          }}>
            CRIME<br />SHEILD
          </strong>
        </div>

        <p style={{
          color: colors.muted,
          fontSize: 11,
          fontWeight: 'bold',
          letterSpacing: 1,
          padding: '0 10px'
        }}>
          MAIN MENU
        </p>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {navItems.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'police') {
                  setMobileMenuOpen(false)
                  navigate('/police-stations')
                } else if (item.id === 'emergency') {
                  changePage('emergency')
                } else {
                  changePage(item.id)
                }
              }}
              style={{
                ...buttonStyle,
                background: activePage === item.id ? '#222222' : 'transparent',
                color: activePage === item.id ? '#ffffff' : colors.text
              }}
            >
              <Icon type={item.icon} />
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{
          marginTop: 'auto',
          borderTop: `1px solid ${colors.border}`,
          paddingTop: 18
        }}>
          <button
            type="button"
            onClick={toggleTheme}
            style={{
              ...buttonStyle,
              background: colors.soft,
              color: colors.text,
              marginBottom: 8
            }}
          >
            <span style={{ fontSize: 20, color: isDark ? '#f2c14e' : '#6478e8' }}>
              {isDark ? '☀' : '☾'}
            </span>
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              ...buttonStyle,
              background: '#222222',
              color: '#ffffff'
            }}
          >
            <Icon type="logout" />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main" style={{
        flex: 1,
        minWidth: 0,
        padding: 25,
        boxSizing: 'border-box'
      }}>

        {/* MOBILE HEADER */}
        <div className="mobile-dashboard-header">
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg width="25" height="25" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
          <strong>CRIME SHEILD</strong>
        </div>

        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 15,
          flexWrap: 'wrap',
          marginBottom: 25
        }}>
          <div>
            <h1 style={{ margin: '0 0 7px', fontSize: 27 }}>
              {activePage === 'dashboard' ? 'Dashboard' :
               activePage === 'posts' ? 'Community Posts' :
               activePage === 'report' ? (isPolice ? 'Create Police Post' : 'Report Incident') :
               activePage === 'profile' ? 'My Profile' :
               activePage === 'emergency' ? 'Emergency Numbers' : 'Dashboard'}
            </h1>
            <p style={{ margin: 0, color: colors.muted }}>
              Welcome back, {currentUser?.fullName || 'User'}
            </p>
          </div>

          <div className="dashboard-user-chip" style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: colors.card,
            border: `1px solid ${colors.border}`,
            borderRadius: 10,
            padding: '10px 14px'
          }}>
            <UserAvatar
              picture={currentUser?.profilePicture}
              name={currentUser?.fullName}
              size={42}
            />
            <div>
              <strong>{currentUser?.fullName || 'User'}</strong>
              <p style={{ margin: '4px 0 0', fontSize: 12, color: colors.muted }}>
                {isPolice ? 'Police Account' : 'Citizen Account'}
              </p>
            </div>
          </div>
        </header>

        {error && (
          <div style={{
            padding: 12,
            borderRadius: 8,
            marginBottom: 15,
            color: '#b71c1c',
            background: '#ffebee'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            padding: 12,
            borderRadius: 8,
            marginBottom: 15,
            color: '#176b2c',
            background: '#e3f5e7'
          }}>
            {success}
          </div>
        )}

        {/* DASHBOARD OVERVIEW */}
        {(activePage === 'dashboard' || activePage === 'posts') && (
          <>
            <div className="dashboard-stats-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 15,
              marginBottom: 25
            }}>
              {[
                { title: 'Total Community Posts', value: posts.length, icon: 'posts' },
                { title: 'My Posts', value: myPosts.length, icon: 'profile' },
                { title: 'Pending Reports', value: posts.filter(post => post.postType !== 'policePost' && post.status !== 'Action Taken').length, icon: 'report' },
                { title: 'Action Taken', value: posts.filter(post => post.status === 'Action Taken').length, icon: 'police' }
              ].map(item => (
                <div key={item.title} style={{
                  background: colors.card,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 12,
                  padding: 20
                }}>
                  <div style={{
                    color: colors.muted,
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    <Icon type={item.icon} size={24} />
                  </div>
                  <p style={{ margin: '0 0 10px', color: colors.muted, fontSize: 13 }}>
                    {item.title}
                  </p>
                  <strong style={{ fontSize: 28 }}>{item.value}</strong>
                </div>
              ))}
            </div>

            <div className="dashboard-content-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.6fr) minmax(280px, 1fr)',
              gap: 20,
              alignItems: 'start'
            }}>
              {/* COMMUNITY FEED */}
              <section style={{ minWidth: 0 }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                  marginBottom: 15
                }}>
                  <h2 style={{ margin: 0, fontSize: 20 }}>Community Feed</h2>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {[
                      { id: 'recent', label: 'Recent Posts' },
                      { id: 'my', label: `My Posts (${myPosts.length})` }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveFeed(tab.id)}
                        style={{
                          padding: '9px 13px',
                          borderRadius: 7,
                          border: `1px solid ${colors.border}`,
                          background: activeFeed === tab.id ? '#222222' : colors.card,
                          color: activeFeed === tab.id ? '#ffffff' : colors.text,
                          cursor: 'pointer',
                          fontWeight: 'bold'
                        }}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="dashboard-feed-list" style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 15,
                  maxHeight: '70vh',
                  overflowY: 'auto',
                  overscrollBehavior: 'contain',
                  paddingRight: 6
                }}>
                  {loading ? (
                    <p>Loading posts...</p>
                  ) : visiblePosts.length === 0 ? (
                    <div style={{
                      background: colors.card,
                      border: `1px solid ${colors.border}`,
                      borderRadius: 10,
                      padding: 25
                    }}>
                      {activeFeed === 'my'
                        ? 'You have not created any posts yet.'
                        : 'No posts have been submitted yet.'}
                    </div>
                  ) : visiblePosts.map(post => {
                    const isPolicePost = post.postType === 'policePost'
                    const isActionTaken = post.status === 'Action Taken'
                    const postUserId = post.user?._id || post.user
                    const isOwnPost = String(postUserId) === String(currentUserId)
                    const isRead = Boolean(post.isReadByCurrentUser)
                    const description = post.description || ''
                    const isExpanded = expandedPosts[post._id]
                    const displayedDescription = description.length > 800 && !isExpanded
                      ? `${description.slice(0, 800)}...`
                      : description

                    const attachments = post.attachments || []
                    const images = attachments.filter(file => file.fileType?.startsWith('image/'))
                    const documents = attachments.filter(file => !file.fileType?.startsWith('image/'))

                    const actionOfficer = post.markedByPolice
                    const actionOfficerName = actionOfficer?.fullName
                    const actionOfficerRank = actionOfficer?.policeRank

                    const postLocation = post.location || ''
                    const mapsLocationUrl = postLocation
                      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(postLocation)}`
                      : ''

                    return (
                      <article
                        key={post._id}
                        id={`post-${post._id}`}
                        style={{
                          background: colors.card,
                          border: `1px solid ${colors.border}`,
                          borderRadius: 12,
                          padding: 18,
                          overflowWrap: 'anywhere'
                        }}
                      >
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 12,
                          flexWrap: 'wrap'
                        }}>
                          <div style={{ display: 'flex', gap: 10, alignItems: 'center', minWidth: 0 }}>
                            <UserAvatar
                              picture={post.reporterProfilePicture || post.user?.profilePicture || post.reporter?.profilePicture}
                              name={post.reporterName}
                              size={42}
                            />
                            <div style={{ minWidth: 0 }}>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 7,
                                flexWrap: 'wrap'
                              }}>
                                <strong>{post.reporterName || 'User'}</strong>
                                {isPolicePost && <PoliceBadge />}
                              </div>
                              {isPolicePost && (
                                <p style={{ margin: '4px 0 0', fontSize: 12, color: colors.muted }}>
                                  {post.policeRank || post.user?.policeRank || 'Police Officer'} · {post.policeStation || post.user?.policeStation || post.location}
                                </p>
                              )}
                              <p style={{ margin: '4px 0 0', fontSize: 11, color: colors.muted }}>
                                {post.createdAt ? new Date(post.createdAt).toLocaleString() : ''}
                              </p>
                            </div>
                          </div>

                          <span style={{
                            background: isPolicePost ? '#e4edf9' : isActionTaken ? '#d8f5df' : '#fff0d6',
                            color: isPolicePost ? '#173f73' : isActionTaken ? '#176b2c' : '#885600',
                            padding: '7px 10px',
                            borderRadius: 6,
                            fontSize: 11,
                            fontWeight: 'bold',
                            height: 'fit-content'
                          }}>
                            {isPolicePost ? 'Official Police Post' : isActionTaken ? 'Action Taken' : 'Pending'}
                          </span>
                        </div>

                        {!isPolicePost && isActionTaken && (
                          <div style={{
                            marginTop: 12,
                            padding: '11px 13px',
                            background: colors.soft,
                            border: `1px solid ${colors.border}`,
                            borderRadius: 7,
                            fontSize: 12,
                            lineHeight: 1.6
                          }}>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 7,
                              color: isDark ? '#9fe0ae' : '#176b2c',
                              fontWeight: 'bold',
                              marginBottom: 4
                            }}>
                              <Icon type="police" />
                              Action taken by police
                            </div>
                            <div>
                              <strong>Name:</strong>{' '}
                              {actionOfficerName || 'Police officer'}
                            </div>
                            <div>
                              <strong>Rank:</strong>{' '}
                              {actionOfficerRank || 'Rank not available'}
                            </div>
                          </div>
                        )}

                        {!isPolicePost && postLocation && (
                          <p style={{
                            color: colors.muted,
                            fontSize: 13,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            flexWrap: 'wrap'
                          }}>
                            <span>Location:</span>
                            <a
                              href={mapsLocationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open this report location in Google Maps"
                              style={{
                                color: isDark ? '#80baff' : '#176fc1',
                                textDecoration: 'underline',
                                fontWeight: 600,
                                cursor: 'pointer'
                              }}
                            >
                              {postLocation} ↗
                            </a>
                          </p>
                        )}

                        <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                          {displayedDescription}
                        </p>

                        {description.length > 800 && (
                          <button
                            type="button"
                            onClick={() => setExpandedPosts(previous => ({
                              ...previous,
                              [post._id]: !previous[post._id]
                            }))}
                            style={{
                              border: 'none',
                              background: 'transparent',
                              color: '#2677c9',
                              cursor: 'pointer',
                              fontWeight: 'bold'
                            }}
                          >
                            {isExpanded ? 'Read Less' : 'Read More'}
                          </button>
                        )}

                        {images.length > 0 && (
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                            gap: 10,
                            marginTop: 15
                          }}>
                            {images.map((file, index) => (
                              <a
                                key={file.fileName || index}
                                href={`${API}${file.fileUrl}`}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <img
                                  src={`${API}${file.fileUrl}`}
                                  alt={file.originalName || 'Post attachment'}
                                  style={{
                                    width: '100%',
                                    height: 'auto',
                                    maxHeight: 360,
                                    objectFit: 'contain',
                                    borderRadius: 6,
                                    display: 'block'
                                  }}
                                />
                              </a>
                            ))}
                          </div>
                        )}

                        {documents.length > 0 && (
                          <div style={{ marginTop: 15 }}>
                            <strong>Attached Documents</strong>
                            {documents.map((file, index) => (
                              <a
                                key={file.fileName || index}
                                href={`${API}${file.fileUrl}`}
                                target="_blank"
                                rel="noreferrer"
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  gap: 10,
                                  padding: 10,
                                  marginTop: 8,
                                  background: colors.soft,
                                  color: colors.text,
                                  textDecoration: 'none',
                                  borderRadius: 6,
                                  fontSize: 12
                                }}
                              >
                                <span>{file.originalName}</span>
                                <span>Open ↗</span>
                              </a>
                            ))}
                          </div>
                        )}

                        {isPolice && !isPolicePost && !isActionTaken && (
                          <button
                            type="button"
                            onClick={() => handleMarkAction(post._id)}
                            disabled={markingPost === post._id}
                            style={{
                              marginTop: 12,
                              background: '#176b2c',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: 6,
                              padding: '9px 12px',
                              cursor: 'pointer'
                            }}
                          >
                            {markingPost === post._id ? 'Marking...' : 'Mark Action Taken'}
                          </button>
                        )}

                        {activeFeed === 'my' && isOwnPost && (
                          <button
                            type="button"
                            onClick={() => handleDeletePost(post)}
                            disabled={deletingPost === post._id}
                            style={{
                              marginTop: 12,
                              marginLeft: 8,
                              background: '#c62828',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: 6,
                              padding: '9px 12px',
                              cursor: 'pointer'
                            }}
                          >
                            {deletingPost === post._id ? 'Deleting...' : 'Delete Post'}
                          </button>
                        )}

                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          borderTop: `1px solid ${colors.border}`,
                          paddingTop: 12,
                          marginTop: 15
                        }}>
                          <button
                            type="button"
                            title={isRead ? 'Mark as unread' : 'Mark as read'}
                            onClick={() => handleToggleRead(post)}
                            disabled={readingPost === post._id}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 7,
                              padding: '7px 12px',
                              borderRadius: 6,
                              border: `1px solid ${colors.border}`,
                              background: isRead ? '#222222' : colors.card,
                              color: isRead ? '#ffffff' : colors.text,
                              cursor: 'pointer'
                            }}
                          >
                            <BookIcon isRead={isRead} />
                            {Number(post.readCount || 0)}
                          </button>

                          <span style={{ color: colors.muted }}>|</span>

                          <button
                            type="button"
                            onClick={() => handleSharePost(post)}
                            disabled={sharingPost === post._id}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 7,
                              padding: '7px 10px',
                              border: 'none',
                              background: 'transparent',
                              color: colors.text,
                              cursor: 'pointer',
                              fontWeight: 'bold'
                            }}
                          >
                            <ShareIcon />
                            {sharingPost === post._id ? 'Copying...' : 'Share'}
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>

              {/* QUICK ACTION / POST COMPOSER */}
              <aside className="dashboard-composer" style={{
                background: colors.card,
                border: `1px solid ${colors.border}`,
                borderRadius: 12,
                padding: 20
              }}>
                <h2 style={{
                  marginTop: 0,
                  fontSize: 19,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9
                }}>
                  <Icon type="location" size={24} />
                  {isPolice ? 'Police Review Panel' : 'Quick Report'}
                </h2>

                {isPolice && (
                  <p style={{ color: colors.muted, fontSize: 13, lineHeight: 1.5 }}>
                    Review citizen reports and mark them as Action Taken when appropriate.
                  </p>
                )}

                <form onSubmit={handlePost} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10
                }}>
                  {isPolice ? (
                    <div style={{
                      background: colors.soft,
                      padding: 12,
                      borderRadius: 7,
                      fontSize: 13
                    }}>
                      <strong>{currentUser?.fullName || 'Police Officer'}</strong>
                      <p style={{ margin: '5px 0' }}>{currentUser?.policeRank}</p>
                      <p style={{ margin: 0 }}>{currentUser?.policeStation}</p>
                    </div>
                  ) : (
                    <>
                      <label style={{ fontWeight: 'bold', fontSize: 13 }}>
                        Incident Location
                      </label>

                      <div style={{
                        display: 'flex',
                        alignItems: 'stretch',
                        gap: 8,
                        flexWrap: 'wrap'
                      }}>
                        <input
                          value={location}
                          onChange={event => setLocation(event.target.value)}
                          placeholder="Enter incident location"
                          required
                          style={{
                            flex: '1 1 150px',
                            minWidth: 0,
                            boxSizing: 'border-box',
                            padding: 11,
                            border: `1px solid ${colors.border}`,
                            borderRadius: 6,
                            background: colors.input,
                            color: colors.text
                          }}
                        />

                        <button
                          type="button"
                          onClick={handleGetExactLocation}
                          disabled={gettingLocation}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 7,
                            padding: '10px 12px',
                            border: 'none',
                            borderRadius: 6,
                            background: '#176fc1',
                            color: '#ffffff',
                            cursor: gettingLocation ? 'not-allowed' : 'pointer',
                            opacity: gettingLocation ? 0.7 : 1,
                            fontWeight: 'bold',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          {gettingLocation ? 'Getting Location...' : 'Exact Location'}
                        </button>
                      </div>

                      <p style={{
                        margin: '0 0 4px',
                        fontSize: 11,
                        color: colors.muted,
                        lineHeight: 1.5
                      }}>
                        You can type a location manually or use Exact Location to get your device coordinates.
                      </p>
                    </>
                  )}

                  <label style={{ fontWeight: 'bold', fontSize: 13 }}>
                    {isPolice ? 'Post Description' : 'Incident Description'}
                  </label>

                  <textarea
                    value={postText}
                    onChange={event => setPostText(event.target.value)}
                    placeholder={isPolice ? 'Write an official police update...' : 'Describe the incident...'}
                    required
                    style={{
                      width: '100%',
                      minHeight: 150,
                      boxSizing: 'border-box',
                      padding: 11,
                      border: `1px solid ${colors.border}`,
                      borderRadius: 6,
                      resize: 'vertical',
                      background: colors.input,
                      color: colors.text,
                      fontFamily: 'Arial, sans-serif'
                    }}
                  />

                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,.pdf,.doc,.docx"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />

                  <button
                    type="button"
                    title="Attach images or documents"
                    aria-label="Attach images or documents"
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'flex-start',
                      alignSelf: 'flex-start',
                      gap: 8,
                      width: 'fit-content',
                      padding: '10px 12px',
                      border: `1px solid ${colors.border}`,
                      borderRadius: 7,
                      background: colors.soft,
                      color: colors.text,
                      cursor: 'pointer'
                    }}
                  >
                    <AttachmentIcon />
                    <GalleryIcon />
                  </button>

                  {files.length > 0 && (
                    <div style={{
                      background: colors.soft,
                      padding: 10,
                      borderRadius: 6,
                      fontSize: 12
                    }}>
                      <strong>Selected Files ({files.length})</strong>

                      {files.map((file, index) => (
                        <div key={`${file.name}-${index}`} style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                          marginTop: 8,
                          overflowWrap: 'anywhere'
                        }}>
                          <span>{file.name}</span>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => {
                          setFiles([])
                          if (fileInputRef.current) fileInputRef.current.value = ''
                        }}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#c62828',
                          cursor: 'pointer',
                          padding: '8px 0 0',
                          fontWeight: 'bold'
                        }}
                      >
                        Remove Selected Files
                      </button>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      background: '#222222',
                      color: '#ffffff',
                      padding: 13,
                      border: 'none',
                      borderRadius: 7,
                      cursor: 'pointer',
                      fontWeight: 'bold'
                    }}
                  >
                    {submitting
                      ? 'Publishing...'
                      : isPolice
                        ? 'Publish Police Post'
                        : 'Submit Report'}
                  </button>
                </form>
              </aside>
            </div>
          </>
        )}

        {/* PROFILE PAGE */}
        {activePage === 'profile' && (
          <section className="dashboard-profile-card" style={{
            maxWidth: 700,
            margin: '0 auto',
            background: colors.card,
            border: `1px solid ${colors.border}`,
            borderRadius: 12,
            padding: 25
          }}>
            <div style={{ textAlign: 'center' }}>
              <UserAvatar
                picture={currentUser?.profilePicture}
                name={currentUser?.fullName}
                size={120}
              />
              <h2>{currentUser?.fullName || 'User'}</h2>
              <p style={{ color: colors.muted }}>
                {isPolice ? 'Police Account' : 'Citizen Account'}
              </p>
            </div>

            <input
              ref={profilePictureInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleProfilePictureChange}
              disabled={profilePictureUploading}
              style={{ display: 'none' }}
            />

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 10,
              flexWrap: 'wrap',
              margin: '20px 0'
            }}>
              <button
                type="button"
                onClick={() => profilePictureInputRef.current?.click()}
                disabled={profilePictureUploading}
                style={{
                  background: '#222222',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 7,
                  padding: '11px 15px',
                  cursor: 'pointer'
                }}
              >
                {profilePictureUploading ? 'Uploading...' : 'Edit Profile Picture'}
              </button>

              <button
                type="button"
                onClick={handleEditProfile}
                style={{
                  background: colors.card,
                  color: colors.text,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 7,
                  padding: '11px 15px',
                  cursor: 'pointer'
                }}
              >
                Edit Profile
              </button>
            </div>

            {showEditProfile && (
              <form onSubmit={handleSaveProfile} style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                padding: 18,
                background: colors.soft,
                borderRadius: 8,
                marginBottom: 20
              }}>
                <h3>Edit Your Profile</h3>

                <label>Full Name</label>
                <input
                  name="fullName"
                  value={editProfileData.fullName}
                  onChange={handleEditProfileChange}
                  required
                  style={inputStyle(colors)}
                />

                {isPolice ? (
                  <>
                    <label>Police ID (Locked)</label>
                    <input value={currentUser?.policeId || 'Not provided'} disabled style={inputStyle(colors)} />

                    <label>Police Station</label>
                    <input
                      name="policeStation"
                      value={editProfileData.policeStation}
                      onChange={handleEditProfileChange}
                      required
                      style={inputStyle(colors)}
                    />

                    <label>Police Rank / Designation</label>
                    <select
                      name="policeRank"
                      value={editProfileData.policeRank}
                      onChange={handleEditProfileChange}
                      required
                      style={inputStyle(colors)}
                    >
                      <option value="">Select rank</option>
                      {policeRanks.map(rank => (
                        <option key={rank} value={rank}>{rank}</option>
                      ))}
                    </select>
                  </>
                ) : (
                  <>
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      name="dob"
                      value={editProfileData.dob}
                      onChange={handleEditProfileChange}
                      required
                      style={inputStyle(colors)}
                    />

                    <label>Address</label>
                    <textarea
                      name="address"
                      value={editProfileData.address}
                      onChange={handleEditProfileChange}
                      required
                      style={inputStyle(colors)}
                    />
                  </>
                )}

                <label>National ID (NID) - Locked</label>
                <input value={currentUser?.nid || 'Not provided'} disabled style={inputStyle(colors)} />

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="submit" disabled={profileSaving} style={primaryButton}>
                    {profileSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button type="button" onClick={() => setShowEditProfile(false)} style={secondaryButton}>
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <h3>Personal Information</h3>
            <ProfileRow label="Full Name" value={currentUser?.fullName} />
            <ProfileRow label="National ID (NID)" value={currentUser?.nid} />

            {isPolice ? (
              <>
                <ProfileRow label="Police ID" value={currentUser?.policeId} />
                <ProfileRow label="Police Rank / Designation" value={currentUser?.policeRank} />
                <ProfileRow label="Police Station" value={currentUser?.policeStation} />
                <ProfileRow label="Verification Status" value={currentUser?.isPoliceVerified ? 'Verified' : 'Not Verified'} />
              </>
            ) : (
              <>
                <ProfileRow label="Date of Birth" value={formatDate(currentUser?.dob)} />
                <ProfileRow label="Address" value={currentUser?.address} />
              </>
            )}

            <ProfileRow label="Account Type" value={isPolice ? 'Police' : 'Citizen'} />
          </section>
        )}

        {/* EMERGENCY PAGE */}
        {activePage === 'emergency' && (
          <section className="dashboard-emergency-card" style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
            borderRadius: 12,
            padding: 25
          }}>
            <h2>Emergency Numbers</h2>
            <p>Bangladesh National Emergency Service: <strong>999</strong></p>
            <p>Fire Service: <strong>102</strong></p>
            <p>Women and Children Helpline: <strong>109</strong></p>
            <p>Child Helpline: <strong>1098</strong></p>
          </section>
        )}
      </main>
    </div>
  )
}

function inputStyle(colors) {
  return {
    width: '100%',
    boxSizing: 'border-box',
    padding: 11,
    border: `1px solid ${colors.border}`,
    borderRadius: 6,
    background: colors.input,
    color: colors.text
  }
}

function ProfileRow({ label, value }) {
  return (
    <div className="dashboard-profile-row" style={{
      display: 'flex',
      justifyContent: 'space-between',
      gap: 15,
      padding: '13px 0',
      borderBottom: '1px solid #dddddd',
      overflowWrap: 'anywhere'
    }}>
      <strong>{label}</strong>
      <span>{value || 'Not provided'}</span>
    </div>
  )
}

const primaryButton = {
  background: '#222222',
  color: '#ffffff',
  border: 'none',
  borderRadius: 6,
  padding: '11px 16px',
  cursor: 'pointer',
  fontWeight: 'bold'
}

const secondaryButton = {
  background: '#ffffff',
  color: '#222222',
  border: '1px solid #777777',
  borderRadius: 6,
  padding: '11px 16px',
  cursor: 'pointer'
}

export default UserDashboard
