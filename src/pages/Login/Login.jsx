import { useState } from 'react'
import './Login.scss'
import Icon from '../../components/common/Icon'
import Button from '../../components/common/Button'
import { ICONS } from '../../assets/icons/icons'
import { useAuth } from '../../contexts/AuthContext'

function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter email and password')
      return
    }

    setLoading(true)
    try {
      await login(email, password)
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login">
      <form className="login__card" onSubmit={handleSubmit} noValidate>
        <div className="login__header">
          <Icon name={ICONS.DIRECTIONS_BUS} size="xl" color="primary" />
          <h1 className="login__title">Shuttle Booking</h1>
          <p className="login__subtitle">Sign in to your account</p>
        </div>

        {error && (
          <div className="login__error" role="alert">
            <Icon name={ICONS.ERROR} size="sm" color="danger" />
            <span>{error}</span>
          </div>
        )}

        <div className="login__field">
          <label className="login__label" htmlFor="login-email">Email</label>
          <input
            id="login-email"
            className="login__input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <div className="login__field">
          <label className="login__label" htmlFor="login-password">Password</label>
          <input
            id="login-password"
            className="login__input"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        <Button
          label="Sign In"
          variant="primary"
          size="lg"
          type="submit"
          fullWidth
          loading={loading}
          icon={<Icon name={ICONS.ONBOARD} size="sm" />}
        />
      </form>
    </div>
  )
}

export default Login
