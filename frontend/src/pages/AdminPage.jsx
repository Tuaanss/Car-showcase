import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { bookingAPI, carAPI } from '../services/api'
import './AdminPage.css'

const AdminPage = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('bookings') // 'bookings' | 'cars'
  const [bookings, setBookings] = useState([])
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Kiểm tra đăng nhập và quyền admin
    const stored = localStorage.getItem('webxeUser')
    if (!stored) {
      navigate('/login')
      return
    }

    try {
      const userData = JSON.parse(stored)
      setUser(userData)
      
      if (userData.role !== 'admin') {
        setError('Bạn không có quyền truy cập trang này')
        setTimeout(() => navigate('/account'), 2000)
        return
      }
    } catch {
      navigate('/login')
      return
    }

    loadData()
  }, [navigate])

  // Kiểm tra tab từ URL params khi component mount hoặc URL thay đổi
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const tab = urlParams.get('tab')
    if (tab === 'cars' || tab === 'bookings') {
      setActiveTab(tab)
    }
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      setError('')

      if (activeTab === 'bookings') {
        const bookingsData = await bookingAPI.getAllBookings()
        setBookings(bookingsData)
      } else {
        const carsData = await carAPI.getAllCars()
        setCars(carsData)
      }
    } catch (err) {
      console.error('Error loading data:', err)
      setError(err.message || 'Không thể tải dữ liệu')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.role === 'admin') {
      loadData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab])

  const handleUpdateBookingStatus = async (bookingId, newStatus) => {
    try {
      await bookingAPI.updateBookingStatus(bookingId, newStatus)
      // Reload bookings
      const bookingsData = await bookingAPI.getAllBookings()
      setBookings(bookingsData)
    } catch (err) {
      console.error('Error updating booking status:', err)
      alert(err.message || 'Không thể cập nhật trạng thái')
    }
  }

  const handleDeleteCar = async (carId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa xe này?')) {
      return
    }

    try {
      await carAPI.deleteCar(carId)
      // Reload cars
      const carsData = await carAPI.getAllCars()
      setCars(carsData)
    } catch (err) {
      console.error('Error deleting car:', err)
      alert(err.message || 'Không thể xóa xe')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return '#4caf50'
      case 'cancelled':
        return '#800020'
      default:
        return '#ff9800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed':
        return 'Đã xác nhận'
      case 'cancelled':
        return 'Đã hủy'
      default:
        return 'Chờ xác nhận'
    }
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin-page">
        <div className="admin-error">
          <h2>{error || 'Bạn không có quyền truy cập trang này'}</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Trang Quản Trị</h1>
        <p>Quản lý đặt lịch và xe</p>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('bookings')
            navigate('/admin?tab=bookings', { replace: true })
          }}
        >
          Đặt lịch ({bookings.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'cars' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('cars')
            navigate('/admin?tab=cars', { replace: true })
          }}
        >
          Xe ({cars.length})
        </button>
      </div>

      {error && (
        <div className="admin-error-message">
          {error}
        </div>
      )}

      {loading ? (
        <div className="admin-loading">
          <p>Đang tải dữ liệu...</p>
        </div>
      ) : (
        <>
          {activeTab === 'bookings' && (
            <div className="admin-bookings">
              <h2>Quản lý đặt lịch</h2>
              {bookings.length === 0 ? (
                <p>Chưa có đặt lịch nào</p>
              ) : (
                <div className="bookings-table">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Ngày</th>
                        <th>Giờ</th>
                        <th>Loại</th>
                        <th>Tên xe</th>
                        <th>Tên người dùng</th>
                        <th>Trạng thái</th>
                        <th>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => (
                        <tr key={booking.id}>
                          <td>{booking.id}</td>
                          <td>{booking.date}</td>
                          <td>{booking.timeSlot}</td>
                          <td>{booking.type === 'test-drive' ? 'Lái thử' : 'Tư vấn'}</td>
                          <td>{booking.carName || booking.carId || '-'}</td>
                          <td>{booking.userName || booking.userId || '-'}</td>
                          <td>
                            <span
                              className="status-badge"
                              style={{ backgroundColor: getStatusColor(booking.status) }}
                            >
                              {getStatusText(booking.status)}
                            </span>
                          </td>
                          <td>
                            <div className="action-buttons">
                              {booking.status === 'pending' && (
                                <>
                                  <button
                                    className="btn-confirm"
                                    onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')}
                                  >
                                    Xác nhận
                                  </button>
                                  <button
                                    className="btn-cancel"
                                    onClick={() => handleUpdateBookingStatus(booking.id, 'cancelled')}
                                  >
                                    Hủy
                                  </button>
                                </>
                              )}
                              {booking.status === 'confirmed' && (
                                <button
                                  className="btn-cancel"
                                  onClick={() => handleUpdateBookingStatus(booking.id, 'cancelled')}
                                >
                                  Hủy
                                </button>
                              )}
                              {booking.status === 'cancelled' && (
                                <button
                                  className="btn-confirm"
                                  onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')}
                                >
                                  Khôi phục
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'cars' && (
            <div className="admin-cars">
              <div className="admin-cars-header">
                <h2>Quản lý xe</h2>
                <button
                  className="btn-add-car"
                  onClick={() => navigate('/admin/cars/new')}
                >
                  + Thêm xe mới
                </button>
              </div>
              {cars.length === 0 ? (
                <p>Chưa có xe nào</p>
              ) : (
                <div className="cars-grid-admin">
                  {cars.map((car) => (
                    <div key={car.id} className="car-card-admin">
                      <div className="car-image-admin">
                        {car.images && car.images.length > 0 ? (
                          <img src={car.images[0]} alt={car.name} />
                        ) : (
                          <div className="no-image">Không có ảnh</div>
                        )}
                      </div>
                      <div className="car-info-admin">
                        <h3>{car.name}</h3>
                        <p>{car.brand} - {car.category}</p>
                        <p className="car-price-admin">{car.price}</p>
                        <div className="car-actions">
                          <button
                            className="btn-edit"
                            onClick={() => navigate(`/admin/cars/${car.id}/edit`)}
                          >
                            Sửa
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteCar(car.id)}
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default AdminPage

