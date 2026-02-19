import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [user, setUser] = useState(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/cars?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  // Lắng nghe sự kiện storage để cập nhật user khi đăng nhập/đăng xuất
  useEffect(() => {
    const updateUser = () => {
      const stored = localStorage.getItem('webxeUser')
      if (stored) {
        try {
          setUser(JSON.parse(stored))
        } catch {
          setUser(null)
        }
      } else {
        setUser(null)
      }
    }

    // Kiểm tra ngay lập tức
    updateUser()

    // Lắng nghe sự kiện storage change (khi đăng nhập/đăng xuất từ tab khác)
    window.addEventListener('storage', updateUser)

    // Lắng nghe custom event (khi đăng nhập/đăng xuất từ cùng tab)
    window.addEventListener('userUpdated', updateUser)

    return () => {
      window.removeEventListener('storage', updateUser)
      window.removeEventListener('userUpdated', updateUser)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('webxeUser')
    setUser(null)
    setUserMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo">
            <span className="logo-text">WEBXE</span>
          </Link>

          <nav className="nav-menu">
            <Link to="/" className="nav-link">
              Trang chủ
            </Link>
            <Link to="/cars" className="nav-link">
              Các loại xe
            </Link>
            <Link to="/new-cars" className="nav-link">
              Xe mới
            </Link>
            <Link to="/about" className="nav-link">
              Về chúng tôi
            </Link>
          </nav>

        </div>

        <div className="header-actions">
          <div className="search-container">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Tìm kiếm xe..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-submit">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="7"></circle>
                  <path d="m20 20-3.5-3.5"></path>
                </svg>
              </button>
            </form>
          </div>

          <div className="user-actions">
            {user && user.role === 'admin' && (
              <Link to="/admin" className="admin-link">
                Quản trị
              </Link>
            )}
            {!user && (
              <button
                type="button"
                className="auth-btn auth-btn-primary"
                onClick={() => navigate('/login')}
              >
                Đăng nhập
              </button>
            )}

            {user && (
              <div className="user-menu">
                <button
                  type="button"
                  className="user-chip"
                  onClick={() => setUserMenuOpen((open) => !open)}
                >
                  {user.name || 'User'}
                </button>
                {userMenuOpen && (
                  <div className="user-dropdown">
                    <div className="user-dropdown-name">{user.name}</div>
                    <div className="user-dropdown-email">{user.email}</div>
                    <Link
                      to="/account"
                      className="user-dropdown-item"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Quản lý tài khoản
                    </Link>
                    <button
                      type="button"
                      className="user-dropdown-logout"
                      onClick={handleLogout}
                    >
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
