
import { useState } from 'react'
import {
  Link,
  Routes,
  Route,
  useNavigate,
  useLocation
} from 'react-router-dom'

import UserDashboard from './UserDashboard'
import PoliceStations from './PoliceStations'
import './App.css'

// Police ranks and designations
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

// Navigation Bar
function Navbar() {
  return (
    <nav className="navbar">
      <h2>CRIME SHEILD</h2>

      <div className="nav-buttons">
        <Link to="/police-stations">
          <button>Police Stations</button>
        </Link>

        <Link to="/">
          <button>Login</button>
        </Link>

        <Link to="/register">
          <button>Registration</button>
        </Link>
      </div>
    </nav>
  )
}

// Footer
function Footer() {
  return (
    <footer>
      <p>About Us | Contact Us | Privacy Policy | Terms</p>
      <p>© 2026 Crime Sheild. All rights reserved.</p>
    </footer>
  )
}

// Login Page
function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate()

  const [loginType, setLoginType] = useState('user')
  const [nid, setNid] = useState('')
  const [policeId, setPoliceId] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleLogin(event) {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    const loginData = {
      nid,
      password,
      accountType: loginType
    }

    if (loginType === 'police') {
      loginData.policeId = policeId
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(loginData)
        }
      )

      const result = await response.json()

      if (!response.ok) {
        setMessage(result.message || 'Login failed.')
        return
      }

      onLoginSuccess(result.user)
      navigate('/user-dashboard')

    } catch (error) {
      console.error('Login request error:', error)

      setMessage(
        'Could not connect to the server. Please make sure the backend is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="main-section">
      <div className="information">
        <h1>BUILD A SAFER COMMUNITY</h1>

        <h3>Your Voice Can Help Stop Crime.</h3>

        <p>
          Crime Sheild is a digital platform designed
          to connect citizens and law enforcement agencies
          to help create safer communities across Bangladesh.
        </p>

        <h3>Why Crime Sheild?</h3>

        <p>
          Crime can happen anywhere, and reporting suspicious
          activities or criminal incidents can help prevent
          further harm. Crime Sheild provides a simple way
          for citizens to share information and report incidents.
        </p>

        <h3>How Does It Work?</h3>

        <p>
          <strong>1. Report an Incident:</strong> Citizens can
          report crimes and suspicious activities through
          the platform.
        </p>

        <p>
          <strong>2. Share Evidence:</strong> Users can submit
          relevant photos, videos, and other supporting information.
        </p>

        <p>
          <strong>3. Police Response:</strong> Authorized police
          officers can review submitted reports and take
          appropriate action.
        </p>

        <p>
          <strong>4. Stay Informed:</strong> Users can follow
          report updates and help build a safer community.
        </p>

        <h3>Our Mission</h3>

        <p>
          Our mission is to encourage public awareness,
          support cooperation between citizens and police,
          and contribute to a safer Bangladesh.
        </p>

        <h3>Together, We Can Make a Difference.</h3>
      </div>

      <div className="login-box">
        <h2>Welcome Back</h2>
        <p>Login to your account</p>

        <div className="login-options">
          <button
            type="button"
            onClick={() => {
              setLoginType('user')
              setMessage('')
            }}
            style={{
              background: loginType === 'user' ? '#222' : '#888'
            }}
          >
            User Login
          </button>

          <button
            type="button"
            onClick={() => {
              setLoginType('police')
              setMessage('')
            }}
            style={{
              background: loginType === 'police' ? '#222' : '#888'
            }}
          >
            Police Login
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label>NID Number</label>
          <input
            type="text"
            placeholder="Enter your NID"
            value={nid}
            onChange={(event) => setNid(event.target.value)}
            required
          />

          {loginType === 'police' && (
            <>
              <label>Police ID</label>
              <input
                type="text"
                placeholder="Enter your Police ID"
                value={policeId}
                onChange={(event) => setPoliceId(event.target.value)}
                required
              />
            </>
          )}

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {message && (
            <p style={{ color: 'red' }}>
              {message}
            </p>
          )}

          <button
            className="login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="extra-links">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

        <p className="extra-links">
          Forgot password?
        </p>
      </div>
    </main>
  )
}

// Registration Page
function RegistrationPage() {
  const [registerType, setRegisterType] = useState('user')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    nid: '',
    address: '',
    policeId: '',
    policeStation: '',
    policeRank: ''
  })

  const navigate = useNavigate()

  function handleInputChange(event) {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  async function handleRegister(event) {
    event.preventDefault()
    setMessage('')

    if (password !== confirmPassword) {
      setMessage('Passwords do not match!')
      return
    }

    setLoading(true)

    const registrationData = {
      fullName: formData.fullName,
      nid: formData.nid,
      accountType: registerType,
      password: password
    }

    if (registerType === 'user') {
      registrationData.dob = formData.dob
      registrationData.address = formData.address
    }

    if (registerType === 'police') {
      registrationData.policeId = formData.policeId
      registrationData.policeStation = formData.policeStation
      registrationData.policeRank = formData.policeRank
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(registrationData)
        }
      )

      const result = await response.json()

      if (!response.ok) {
        setMessage(result.message || 'Registration failed.')
        return
      }

      alert('Registration successful! You can now login.')

      navigate('/')

    } catch (error) {
      console.error('Registration request error:', error)

      setMessage(
        'Could not connect to the server. Please make sure the backend is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="registration-section">
      <div className="registration-info">
        <h1>JOIN CRIME SHEILD</h1>

        <h3>Be Part of a Safer Bangladesh.</h3>

        <p>
          Create your account and become part of a community
          working together to prevent crime and improve public safety.
        </p>

        <h3>Register Today</h3>

        <p>
          Citizens can report incidents and share useful information.
          Police officers can register to access the police side
          of the platform, subject to verification.
        </p>
      </div>

      <div className="registration-box">
        <h2>Create Your Account</h2>
        <p>Choose your account type</p>

        <div className="login-options">
          <button
            type="button"
            onClick={() => {
              setRegisterType('user')
              setMessage('')
            }}
            style={{
              background: registerType === 'user' ? '#222' : '#888'
            }}
          >
            User
          </button>

          <button
            type="button"
            onClick={() => {
              setRegisterType('police')
              setMessage('')
            }}
            style={{
              background: registerType === 'police' ? '#222' : '#888'
            }}
          >
            Police
          </button>
        </div>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleInputChange}
            required
          />

          {registerType === 'user' && (
            <>
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleInputChange}
                required
              />
            </>
          )}

          <label>NID Number</label>
          <input
            type="text"
            name="nid"
            placeholder="Enter your NID number"
            value={formData.nid}
            onChange={handleInputChange}
            required
          />

          {registerType === 'user' && (
            <>
              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </>
          )}

          {registerType === 'police' && (
            <>
              <label>Police ID</label>
              <input
                type="text"
                name="policeId"
                placeholder="Enter your Police ID"
                value={formData.policeId}
                onChange={handleInputChange}
                required
              />

              <label>Police Station</label>
              <input
                type="text"
                name="policeStation"
                placeholder="Enter your Police Station"
                value={formData.policeStation}
                onChange={handleInputChange}
                required
              />

              <label>Police Rank / Designation</label>
              <select
                name="policeRank"
                value={formData.policeRank}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  marginBottom: '15px',
                  borderRadius: '5px',
                  border: '1px solid #ccc',
                  fontSize: '15px'
                }}
              >
                <option value="">Select your police rank / designation</option>

                {policeRanks.map((rank) => (
                  <option key={rank} value={rank}>
                    {rank}
                  </option>
                ))}
              </select>
            </>
          )}

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />

          {message && (
            <p style={{ color: 'red' }}>
              {message}
            </p>
          )}

          <button
            className="login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Create Account'}
          </button>
        </form>

        <p className="extra-links">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </main>
  )
}

// Main Application
function App() {
  const location = useLocation()

  // Restore the logged-in user after refreshing the page
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('crimeSheildUser')
      return savedUser ? JSON.parse(savedUser) : null
    } catch (error) {
      console.error('Could not restore saved user:', error)
      localStorage.removeItem('crimeSheildUser')
      return null
    }
  })

  // Save user information immediately after successful login
  function handleLoginSuccess(user) {
    setLoggedInUser(user)
    localStorage.setItem('crimeSheildUser', JSON.stringify(user))
  }

  return (
    <div className="website">
      {location.pathname !== '/user-dashboard' && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
            <LoginPage onLoginSuccess={handleLoginSuccess} />
          }
        />

        <Route
          path="/register"
          element={<RegistrationPage />}
        />

        <Route
          path="/police-stations"
          element={<PoliceStations />}
        />

        <Route
          path="/user-dashboard"
          element={<UserDashboard user={loggedInUser} />}
        />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
