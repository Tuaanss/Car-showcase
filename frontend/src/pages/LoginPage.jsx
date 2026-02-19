import { useState, useEffect } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { authAPI } from '../services/api'
import './AuthPages.css'

const LoginPage = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Lấy email và password từ URL params (khi chuyển từ trang đăng ký)
  useEffect(() => {
    const emailParam = searchParams.get('email')
    const passwordParam = searchParams.get('password')
    
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam))
    }
    if (passwordParam) {
      setPassword(decodeURIComponent(passwordParam))
    }
  }, [searchParams])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Sử dụng state nếu có, nếu không thì lấy từ form
      const formData = new FormData(e.target)
      const emailValue = email || formData.get('email') || ''
      const passwordValue = password || formData.get('password') || ''

      const response = await authAPI.login(emailValue, passwordValue)
      
      // Lưu thông tin user và token
      const userData = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        token: response.token,
        role: response.user.role || 'user',
      }
      
      localStorage.setItem('webxeUser', JSON.stringify(userData))
      // Dispatch event để Header cập nhật
      window.dispatchEvent(new Event('userUpdated'))
      navigate('/')
    } catch (err) {
      setError(err.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại email và mật khẩu.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-image-section">
          <img 
            src="https://idsb.tmgrup.com.tr/ly/uploads/images/2021/05/30/118050.jpg" 
            alt="Luxury cars"
            className="auth-image"
          />
        </div>
        <div className="auth-card">
        <h1 className="auth-title">Đăng nhập</h1>
        <p className="auth-subtitle">Đăng nhập đặt lịch tư vấn, lái thử và mua xe yêu thích.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Mật khẩu</label>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="auth-extra-row">
            <label className="auth-checkbox">
              <input type="checkbox" />
              <span>Ghi nhớ đăng nhập</span>
            </label>
            <button type="button" className="auth-link-button">
              Quên mật khẩu?
            </button>
          </div>

          <button type="submit" className="auth-primary-btn" disabled={loading}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        {error && (
          <div className="auth-error" style={{ color: '#800020', marginTop: '10px', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <p className="auth-switch-text">
          Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
        </p>
      </div>
      </div>
    </div>
  )
}

export default LoginPage




