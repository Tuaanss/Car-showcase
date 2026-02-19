import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authAPI } from '../services/api'
import './AuthPages.css'

const RegisterPage = () => {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [registeredEmail, setRegisteredEmail] = useState('')
  const [registeredPassword, setRegisteredPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    const formData = new FormData(e.target)
    const name = formData.get('name') || ''
    const email = formData.get('email') || ''
    const password = formData.get('password') || ''
    const confirmPassword = formData.get('confirmPassword') || ''

    // Validate
    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp')
      return
    }

    if (password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }

    setLoading(true)

    try {
      await authAPI.register(name, email, password)
      
      // Lưu thông tin để chuyển sang trang login
      setRegisteredEmail(email)
      setRegisteredPassword(password)
      setSuccess(true)
      
      // Sau 2 giây, chuyển đến trang đăng nhập với thông tin đã điền sẵn
      setTimeout(() => {
        navigate(`/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`)
      }, 2000)
    } catch (err) {
      setError(err.message || 'Đăng ký thất bại. Email có thể đã được sử dụng.')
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
        <h1 className="auth-title">Đăng ký</h1>
        <p className="auth-subtitle">Tạo tài khoản để lưu cấu hình xe, đặt lịch và nhiều hơn nữa.</p>

        {success ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ 
              color: '#4caf50', 
              fontSize: '48px', 
              marginBottom: '20px' 
            }}>✓</div>
            <h2 style={{ color: '#4caf50', marginBottom: '10px' }}>Đăng ký thành công!</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              Đang chuyển đến trang đăng nhập...
            </p>
          </div>
        ) : (
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="register-name">Họ và tên</label>
              <input id="register-name" name="name" type="text" placeholder="Nguyễn Văn A" required />
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email</label>
              <input id="register-email" name="email" type="email" placeholder="you@example.com" required />
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Mật khẩu</label>
              <input id="register-password" name="password" type="password" placeholder="••••••••" required minLength={6} />
            </div>

            <div className="auth-field">
              <label htmlFor="register-confirm">Nhập lại mật khẩu</label>
              <input id="register-confirm" name="confirmPassword" type="password" placeholder="••••••••" required />
            </div>

            {error && (
              <div className="auth-error" style={{ color: '#800020', marginTop: '10px', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <button type="submit" className="auth-primary-btn" disabled={loading}>
              {loading ? 'Đang đăng ký...' : 'Đăng ký'}
            </button>
          </form>
        )}

        <p className="auth-switch-text">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
      </div>
    </div>
  )
}

export default RegisterPage




