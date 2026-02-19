import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authAPI, bookingAPI, carAPI } from '../services/api'
import './AccountPage.css'

const AccountPage = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ name: '', phone: '', address: '' })
  const [editLoading, setEditLoading] = useState(false)
  const [editError, setEditError] = useState('')
  const [editSuccess, setEditSuccess] = useState(false)

  useEffect(() => {
    // Kiểm tra đăng nhập
    const stored = localStorage.getItem('webxeUser')
    if (!stored) {
      navigate('/login')
      return
    }

    const loadData = async () => {
      try {
        setLoading(true)
        setError('')

        // Lấy thông tin user từ localStorage
        const userData = JSON.parse(stored)
        
        // Lấy thông tin đầy đủ từ API (bao gồm phone, address và role)
        try {
          const fullUserData = await authAPI.getMe()
          const userInfo = fullUserData.user || userData
          
          // Cập nhật localStorage với thông tin đầy đủ (bao gồm role)
          const updatedUserData = {
            ...userData,
            ...userInfo,
            token: userData.token // Giữ lại token
          }
          localStorage.setItem('webxeUser', JSON.stringify(updatedUserData))
          
          setUser(userInfo)
          // Set form values
          setEditForm({
            name: userInfo.name || '',
            phone: userInfo.phone || '',
            address: userInfo.address || '',
          })
        } catch {
          // Nếu API fail, dùng data từ localStorage
          setUser(userData)
          setEditForm({
            name: userData.name || '',
            phone: userData.phone || '',
            address: userData.address || '',
          })
        }

        // Lấy danh sách bookings
        const bookingsData = await bookingAPI.getMyBookings()
        
        // Lấy thông tin xe cho mỗi booking
        const bookingsWithCars = await Promise.all(
          bookingsData.map(async (booking) => {
            try {
              const car = await carAPI.getCarById(booking.carId)
              return { ...booking, car }
            } catch {
              return { ...booking, car: null }
            }
          })
        )

        setBookings(bookingsWithCars)
      } catch (err) {
        console.error('Error loading account data:', err)
        setError('Không thể tải thông tin tài khoản. Vui lòng thử lại sau.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [navigate])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Chờ xác nhận',
      confirmed: 'Đã xác nhận',
      cancelled: 'Đã hủy',
    }
    return labels[status] || status
  }

  const getStatusClass = (status) => {
    const classes = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      cancelled: 'status-cancelled',
    }
    return classes[status] || ''
  }

  const getTypeLabel = (type) => {
    return type === 'consult' ? 'Tư vấn' : 'Lái thử'
  }

  const handleEditClick = () => {
    setIsEditing(true)
    setEditForm({
      name: user?.name || '',
      phone: user?.phone || '',
      address: user?.address || '',
    })
    setEditError('')
    setEditSuccess(false)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditForm({
      name: user?.name || '',
      phone: user?.phone || '',
      address: user?.address || '',
    })
    setEditError('')
    setEditSuccess(false)
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setEditLoading(true)
    setEditError('')
    setEditSuccess(false)

    try {
      console.log('Saving profile with data:', {
        name: editForm.name,
        phone: editForm.phone,
        address: editForm.address
      })
      
      const response = await authAPI.updateProfile(
        editForm.name,
        editForm.phone,
        editForm.address
      )
      
      console.log('Profile update response:', response)
      
      // Cập nhật user state
      setUser(response.user)
      
      // Cập nhật localStorage
      const stored = localStorage.getItem('webxeUser')
      if (stored) {
        const userData = JSON.parse(stored)
        userData.name = response.user.name
        userData.phone = response.user.phone
        userData.address = response.user.address
        // Giữ lại role nếu có
        if (response.user.role) {
          userData.role = response.user.role
        }
        localStorage.setItem('webxeUser', JSON.stringify(userData))
        // Dispatch event để Header cập nhật
        window.dispatchEvent(new Event('userUpdated'))
      }
      
      setEditSuccess(true)
      setIsEditing(false)
      
      // Ẩn thông báo sau 3 giây
      setTimeout(() => {
        setEditSuccess(false)
      }, 3000)
    } catch (err) {
      setEditError(err.message || 'Cập nhật thông tin thất bại. Vui lòng thử lại.')
    } finally {
      setEditLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="account-page">
        <div className="account-container">
          <div className="loading-state">
            <p>Đang tải thông tin...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="account-page">
        <div className="account-container">
          <div className="error-state">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>Thử lại</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="account-page">
      <div className="account-container">
        <div className="account-header">
          <h1>Quản lý tài khoản</h1>
          <Link to="/cars" className="back-link">
            ← Quay lại danh sách xe
          </Link>
        </div>

        <div className="account-content">
          {/* Thông tin cá nhân */}
          <section className="account-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0 }}>Thông tin cá nhân</h2>
              {!isEditing && (
                <button onClick={handleEditClick} className="edit-profile-btn">
                   Chỉnh sửa
                </button>
              )}
            </div>

            {editSuccess && (
              <div style={{ 
                color: 'green', 
                marginBottom: '15px', 
                padding: '10px', 
                background: '#e8f5e9', 
                borderRadius: '4px' 
              }}>
                ✅ Cập nhật thông tin thành công!
              </div>
            )}

            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="edit-profile-form">
                {editError && (
                  <div style={{ 
                    color: '#800020', 
                    marginBottom: '15px', 
                    padding: '10px', 
                    background: '#fff5f7', 
                    borderRadius: '4px' 
                  }}>
                    ❌ {editError}
                  </div>
                )}

                <div className="edit-form-field">
                  <label htmlFor="edit-name">Họ và tên *</label>
                  <input
                    id="edit-name"
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    required
                    placeholder="Nhập họ và tên"
                  />
                </div>

                <div className="edit-form-field">
                  <label htmlFor="edit-email">Email</label>
                  <input
                    id="edit-email"
                    type="email"
                    value={user?.email || ''}
                    disabled
                    style={{ background: '#f5f5f5', cursor: 'not-allowed' }}
                  />
                  <small style={{ color: '#6b7280', fontSize: '0.85rem' }}>
                    Email không thể thay đổi
                  </small>
                </div>

                <div className="edit-form-field">
                  <label htmlFor="edit-phone">Số điện thoại</label>
                  <input
                    id="edit-phone"
                    type="tel"
                    value={editForm.phone || ''}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    placeholder={user?.phone ? 'Cập nhật số điện thoại' : 'Nhập số điện thoại (chưa có)'}
                  />
                  {!user?.phone && (
                    <small style={{ color: '#6b7280', fontSize: '0.85rem', fontStyle: 'italic' }}>
                      Chưa có số điện thoại. Nhập để thêm mới.
                    </small>
                  )}
                </div>

                <div className="edit-form-field">
                  <label htmlFor="edit-address">Địa chỉ</label>
                  <textarea
                    id="edit-address"
                    value={editForm.address || ''}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    placeholder={user?.address ? 'Cập nhật địa chỉ' : 'Nhập địa chỉ (chưa có)'}
                    rows={3}
                  />
                  {!user?.address && (
                    <small style={{ color: '#6b7280', fontSize: '0.85rem', fontStyle: 'italic' }}>
                      Chưa có địa chỉ. Nhập để thêm mới.
                    </small>
                  )}
                </div>

                <div className="edit-form-actions">
                  <button type="button" onClick={handleCancelEdit} className="cancel-btn" disabled={editLoading}>
                    Hủy
                  </button>
                  <button type="submit" className="save-btn" disabled={editLoading}>
                    {editLoading ? 'Đang lưu...' : 'Lưu thay đổi'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="info-card">
                <div className="info-row">
                  <span className="info-label">Họ và tên:</span>
                  <span className="info-value">{user?.name || 'Chưa có'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{user?.email || 'Chưa có'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Số điện thoại:</span>
                  <span className="info-value">{user?.phone || 'Chưa có'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Địa chỉ:</span>
                  <span className="info-value">{user?.address || 'Chưa có'}</span>
                </div>
              </div>
            )}
          </section>

          {/* Lịch đã đặt */}
          <section className="account-section">
            <h2>Lịch đã đặt ({bookings.length})</h2>
            {bookings.length === 0 ? (
              <div className="empty-bookings">
                <p>Bạn chưa có lịch đặt nào.</p>
                <Link to="/cars" className="btn-primary">
                  Xem các loại xe
                </Link>
              </div>
            ) : (
              <div className="bookings-list">
                {bookings.map((booking) => (
                  <div key={booking.id} className="booking-card">
                    <div className="booking-header">
                      <div className="booking-car-info">
                        {booking.car ? (
                          <>
                            <h3>
                              <Link to={`/cars/${booking.carId}`}>
                                {booking.car.name}
                              </Link>
                            </h3>
                            <p className="booking-car-details">
                              {booking.car.brand} • {booking.car.category}
                            </p>
                          </>
                        ) : (
                          <h3>Xe ID: {booking.carId}</h3>
                        )}
                      </div>
                      <span className={`booking-status ${getStatusClass(booking.status)}`}>
                        {getStatusLabel(booking.status)}
                      </span>
                    </div>

                    <div className="booking-details">
                      <div className="booking-detail-item">
                        <span className="detail-label">Loại dịch vụ:</span>
                        <span className="detail-value">{getTypeLabel(booking.type)}</span>
                      </div>
                      <div className="booking-detail-item">
                        <span className="detail-label">Ngày hẹn:</span>
                        <span className="detail-value">{formatDate(booking.date)}</span>
                      </div>
                      <div className="booking-detail-item">
                        <span className="detail-label">Giờ hẹn:</span>
                        <span className="detail-value">{booking.timeSlot}</span>
                      </div>
                      <div className="booking-detail-item">
                        <span className="detail-label">Trạng thái:</span>
                        <span className={`detail-value ${getStatusClass(booking.status)}`}>
                          {getStatusLabel(booking.status)}
                        </span>
                      </div>
                      {booking.car && (
                        <>
                          <div className="booking-detail-item">
                            <span className="detail-label">Hãng xe:</span>
                            <span className="detail-value">{booking.car.brand || 'N/A'}</span>
                          </div>
                          <div className="booking-detail-item">
                            <span className="detail-label">Loại xe:</span>
                            <span className="detail-value">{booking.car.category || 'N/A'}</span>
                          </div>
                          <div className="booking-detail-item">
                            <span className="detail-label">Giá:</span>
                            <span className="detail-value">{booking.car.price || 'Liên hệ'}</span>
                          </div>
                        </>
                      )}
                      <div className="booking-detail-item">
                        <span className="detail-label">Đặt lúc:</span>
                        <span className="detail-value">
                          {new Date(booking.createdAt).toLocaleString('vi-VN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default AccountPage

