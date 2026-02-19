import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Car3DViewer from '../components/Car3DViewer'
import Rating from '../components/Rating'
import { carAPI, bookingAPI } from '../services/api'
import './CarDetailPage.css'

// Hàm tạo các ca giờ cách nhau 1 tiếng 15 phút
const generateTimeSlots = (startHour = 9, endHour = 17, stepMinutes = 75) => {
  const slots = []
  const start = new Date()
  start.setHours(startHour, 0, 0, 0)

  const end = new Date()
  end.setHours(endHour, 0, 0, 0)

  const current = new Date(start)

  while (current <= end) {
    const h = current.getHours().toString().padStart(2, '0')
    const m = current.getMinutes().toString().padStart(2, '0')
    slots.push(`${h}:${m}`)
    current.setMinutes(current.getMinutes() + stepMinutes)
  }

  return slots
}

const CarDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [viewMode, setViewMode] = useState('images') // 'images' | '3d' | 'video'
  const [selectedImage, setSelectedImage] = useState(0)
  const [showBooking, setShowBooking] = useState(false)
  const [bookingType, setBookingType] = useState('consult') // 'consult' | 'test-drive'
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('')
  const [bookedSlotsFromDB, setBookedSlotsFromDB] = useState([])
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingError, setBookingError] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [user, setUser] = useState(null)

  const timeSlots = generateTimeSlots(9, 17, 75)

  // Lấy thông tin user từ localStorage
  useEffect(() => {
    const stored = localStorage.getItem('webxeUser')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        setUser(null)
      }
    }
  }, [])

  // Lấy booked slots khi bookingDate thay đổi
  useEffect(() => {
    if (car && car.id && bookingDate) {
      const fetchBookedSlots = async () => {
        try {
          const carId = typeof car.id === 'string' ? parseInt(car.id) : car.id
          if (!isNaN(carId) && carId > 0) {
            const response = await bookingAPI.getBookedSlots(carId, bookingDate)
            setBookedSlotsFromDB(response.bookedSlots || [])
          }
        } catch (err) {
          console.error('Error fetching booked slots:', err)
          setBookedSlotsFromDB([])
        }
      }
      fetchBookedSlots()
    } else {
      setBookedSlotsFromDB([])
    }
  }, [car, bookingDate])

  // Fetch car data từ API
  useEffect(() => {
    const fetchCar = async () => {
      try {
        setLoading(true)
        setError(null)
        const carData = await carAPI.getCarById(id)
        
        // Convert specifications từ Map thành object nếu cần
        if (carData.specifications && carData.specifications instanceof Map) {
          carData.specifications = Object.fromEntries(carData.specifications)
        } else if (!carData.specifications) {
          carData.specifications = {}
        }
        
        // Đảm bảo images là array
        if (!Array.isArray(carData.images)) {
          carData.images = carData.images ? [carData.images] : []
        }
        
        setCar(carData)
      } catch (err) {
        console.error('Error fetching car:', err)
        setError('Không thể tải thông tin xe. Vui lòng thử lại sau.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchCar()
    }
  }, [id])

  // Loading state
  if (loading) {
    return (
      <div className="car-detail-page">
        <div className="not-found">
          <h2>Đang tải thông tin xe...</h2>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !car) {
    return (
      <div className="car-detail-page">
        <div className="not-found">
          <h2>{error || 'Không tìm thấy xe'}</h2>
          <Link to="/cars">Quay lại danh sách</Link>
        </div>
      </div>
    )
  }

  const handleOpenBooking = () => {
    setShowBooking((prev) => !prev)
  }

  const handleSelectBookingType = (type) => {
    // Đảm bảo type đúng format
    const validType = type === 'test-drive' ? 'test-drive' : 'consult'
    setBookingType(validType)
    console.log('Booking type selected:', validType)
  }

  const handleSelectTime = (slot) => {
    if (bookedSlotsFromDB.includes(slot)) return
    setBookingTime(slot)
  }

  const handleSubmitBooking = async (e) => {
    e.preventDefault()
    
    // Reset states
    setBookingError('')
    setBookingSuccess(false)
    
    // Validate cơ bản
    if (!bookingDate || !bookingTime) {
      setBookingError('Vui lòng chọn đầy đủ ngày và giờ')
      return
    }

    // Kiểm tra đăng nhập
    if (!user) {
      if (window.confirm('Bạn cần đăng nhập để đặt lịch. Chuyển đến trang đăng nhập?')) {
        navigate('/login')
      }
      return
    }

    // Kiểm tra car có tồn tại không
    if (!car || !car.id) {
      setBookingError('Thông tin xe không hợp lệ')
      return
    }

    // Đảm bảo carId là number
    const carId = typeof car.id === 'string' ? parseInt(car.id) : car.id
    if (isNaN(carId) || carId <= 0) {
      setBookingError('ID xe không hợp lệ')
      return
    }

    // Validate date format (YYYY-MM-DD)
    if (!bookingDate || !/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
      setBookingError('Vui lòng chọn ngày hợp lệ (định dạng: YYYY-MM-DD)')
      return
    }

    // Validate timeSlot format (HH:mm)
    if (!bookingTime || !/^\d{2}:\d{2}$/.test(bookingTime)) {
      setBookingError('Vui lòng chọn giờ hợp lệ (định dạng: HH:mm)')
      return
    }

    // Đảm bảo bookingType đúng format
    const validType = bookingType === 'test-drive' ? 'test-drive' : 'consult'
    
    // Debug log
    console.log('=== Booking Debug ===')
    console.log('Car:', car)
    console.log('Car ID:', car?.id, 'Type:', typeof car?.id, 'Parsed:', carId)
    console.log('Booking Type:', bookingType, 'Valid Type:', validType)
    console.log('Booking Date:', bookingDate, 'Format valid:', /^\d{4}-\d{2}-\d{2}$/.test(bookingDate))
    console.log('Booking Time:', bookingTime, 'Format valid:', /^\d{2}:\d{2}$/.test(bookingTime))
    console.log('User:', user)
    
    // Validate một lần nữa trước khi gửi và đảm bảo tất cả giá trị đều hợp lệ
    const finalCarId = Number(carId)
    const finalType = String(validType)
    const finalDate = String(bookingDate)
    const finalTimeSlot = String(bookingTime)
    
    // Kiểm tra lại một lần nữa
    if (isNaN(finalCarId) || finalCarId <= 0) {
      setBookingError('ID xe không hợp lệ')
      return
    }
    if (!finalType || (finalType !== 'consult' && finalType !== 'test-drive')) {
      setBookingError('Loại đặt lịch không hợp lệ')
      return
    }
    if (!finalDate || !/^\d{4}-\d{2}-\d{2}$/.test(finalDate)) {
      setBookingError('Ngày không hợp lệ')
      return
    }
    if (!finalTimeSlot || !/^\d{2}:\d{2}$/.test(finalTimeSlot)) {
      setBookingError('Giờ không hợp lệ')
      return
    }
    
    const finalData = { 
      carId: finalCarId, 
      type: finalType, 
      date: finalDate, 
      timeSlot: finalTimeSlot
    }
    
    console.log('Final data to send:', finalData)
    console.log('Data types:', {
      carId: typeof finalData.carId,
      type: typeof finalData.type,
      date: typeof finalData.date,
      timeSlot: typeof finalData.timeSlot
    })
    console.log('Data values:', finalData)
    console.log('===================')
    
    setBookingLoading(true)

    try {
      const result = await bookingAPI.createBooking(finalData.carId, finalData.type, finalData.date, finalData.timeSlot)
      console.log('✅ Booking created successfully:', result)
      
      setBookingSuccess(true)
      setBookingError('')
      setBookingDate('')
      setBookingTime('')
      
      // Refresh booked slots sau khi đặt thành công
      const savedDate = bookingDate
      if (savedDate) {
        try {
          const response = await bookingAPI.getBookedSlots(carId, savedDate)
          setBookedSlotsFromDB(response.bookedSlots || [])
        } catch (err) {
          console.error('Error refreshing booked slots:', err)
        }
      }
      
      // Ẩn form sau 3 giây và chuyển đến trang account
      setTimeout(() => {
        setShowBooking(false)
        setBookingSuccess(false)
        navigate('/account')
      }, 3000)
    } catch (err) {
      console.error('❌ Booking error:', err)
      console.error('Error details:', {
        message: err.message,
        status: err.status,
        data: err.data
      })
      
      // Hiển thị lỗi từ server hoặc message mặc định
      let errorMessage = err.message || 'Đặt lịch thất bại. Vui lòng thử lại.'
      
      // Nếu có error data từ server, hiển thị thông tin chi tiết hơn
      if (err.data) {
        if (err.data.message) {
          errorMessage = err.data.message
        }
        // Nếu có missingFields, thêm vào message
        if (err.data.missingFields && err.data.missingFields.length > 0) {
          errorMessage += ` (Thiếu: ${err.data.missingFields.join(', ')})`
        }
      }
      
      setBookingError(errorMessage)
    } finally {
      setBookingLoading(false)
    }
  }

  return (
    <div className="car-detail-page">
      <div className="breadcrumb-nav">
        <Link to="/">Trang chủ</Link>
        <span className="breadcrumb-separator"> - </span>
        <Link to="/cars">Xe</Link>
        <span className="breadcrumb-separator"> -</span>
        <span className="breadcrumb-current">{car.name}</span>
      </div>

      <div className="car-detail-content">
        <div className="car-media-section">
          <div className="view-mode-toggle">
            <button
              className={`toggle-btn ${viewMode === 'images' ? 'active' : ''}`}
              onClick={() => setViewMode('images')}
            >
              Hình ảnh
            </button>
            <button
              className={`toggle-btn ${viewMode === '3d' ? 'active' : ''}`}
              onClick={() => setViewMode('3d')}
            >
              Mô hình 3D
            </button>
            <button
              className={`toggle-btn ${viewMode === 'video' ? 'active' : ''}`}
              onClick={() => setViewMode('video')}
            >
              Video
            </button>
          </div>

          {viewMode === 'images' && (
            <div className="image-gallery">
              {car.images && car.images.length > 0 ? (
                <>
                  <div className="main-image">
                    <img
                      src={car.images[selectedImage] || car.images[0]}
                      alt={car.name}
                      onError={(e) => {
                        e.target.src =
                          'https://via.placeholder.com/1200x800?text=' + encodeURIComponent(car.name)
                      }}
                    />
                  </div>
                  <div className="thumbnail-grid">
                    {car.images.map((img, index) => (
                      <div
                        key={index}
                        className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                        onClick={() => setSelectedImage(index)}
                      >
                        <img
                          src={img}
                          alt={`${car.name} ${index + 1}`}
                          onError={(e) => {
                            e.target.src =
                              'https://via.placeholder.com/200x150?text=' + encodeURIComponent(car.name)
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="main-image">
                  <img
                    src="https://via.placeholder.com/1200x800?text=Không+có+hình+ảnh"
                    alt={car.name}
                  />
                </div>
              )}
            </div>
          )}

          {viewMode === '3d' && (
            <div className="car-3d-section">
              <Car3DViewer
                modelPath={car.modelPath}
                sketchfabUrl={car.sketchfabUrl}
                autoRotate={true}
                rotationSpeed={0.3}
                enableControls={true}
                scale={4}
                position={[0, -0.8, 0]}
                cameraPosition={[6, 2.5, 10]}
                fov={45}
              />
            </div>
          )}

          {viewMode === 'video' && (
            <div className="car-video-inline">
              <div className="video-iframe-wrapper">
                <iframe
                  src={car.videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ'}
                  title={`Video giới thiệu ${car.name}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>

        <div className="car-info-section">
          <div className="car-detail-header">
            <h1>{car.name}</h1>
            <p className="car-category">{car.category}</p>
            <p className="car-price-large">{car.price}</p>
          </div>

          <Rating carId={car.id} />

          <div className="car-description">
            <h2>Mô tả</h2>
            <p>{car.description}</p>
          </div>

          <div className="car-actions">
            <button className="primary-booking-btn" onClick={handleOpenBooking}>
              Đặt lịch tư vấn / lái thử
            </button>

            {showBooking && (
              <div className="booking-panel">
                <div className="booking-type-buttons">
                  <button
                    type="button"
                    className={`booking-type-btn ${bookingType === 'consult' ? 'active' : ''}`}
                    onClick={() => handleSelectBookingType('consult')}
                  >
                    Đặt lịch tư vấn
                  </button>
                  <button
                    type="button"
                    className={`booking-type-btn ${bookingType === 'test-drive' ? 'active' : ''}`}
                    onClick={() => handleSelectBookingType('test-drive')}
                  >
                    Đặt lịch lái thử
                  </button>
                </div>

                <form className="booking-form" onSubmit={handleSubmitBooking}>
                  {bookingSuccess && (
                    <div style={{ color: 'green', marginBottom: '15px', padding: '10px', background: '#e8f5e9', borderRadius: '4px' }}>
                      ✅ Đặt lịch thành công!
                    </div>
                  )}
                  {bookingError && (
                    <div style={{ color: '#800020', marginBottom: '15px', padding: '10px', background: '#fff5f7', borderRadius: '4px' }}>
                      ❌ {bookingError}
                    </div>
                  )}
                  
                  <div className="booking-row">
                    <div className="booking-field">
                      <label htmlFor="booking-date">Ngày</label>
                      <input
                        id="booking-date"
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                  </div>

                  <div className="time-slots">
                    {timeSlots.map((slot) => {
                      const isBooked = bookedSlotsFromDB.includes(slot)
                      const isSelected = bookingTime === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          className={`time-slot-btn ${
                            isBooked ? 'booked' : isSelected ? 'selected' : ''
                          }`}
                          disabled={isBooked}
                          onClick={() => handleSelectTime(slot)}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>

                  <button 
                    type="submit" 
                    className="submit-booking-btn" 
                    disabled={bookingLoading || !bookingDate || !bookingTime}
                  >
                    {bookingLoading ? 'Đang xử lý...' : 'Xác nhận lịch'}
                  </button>
                </form>
              </div>
            )}

            <button 
              className="compare-btn"
              onClick={() => navigate(`/cars?ids=${car.id}`)}
            >
              So sánh thông số với xe khác
            </button>
          </div>
        </div>
      </div>

      <section className="car-spec-section">
        <div className="car-spec-header">
          <h2>Thông số kỹ thuật</h2>
        </div>
        <div className="car-spec-content">
          <div className="car-spec-image">
            <img
              src={car.images && car.images.length > 0 ? car.images[0] : 'https://via.placeholder.com/1000x400?text=' + encodeURIComponent(car.name)}
              alt={car.name}
              onError={(e) => {
                e.target.src =
                  'https://via.placeholder.com/1000x400?text=' + encodeURIComponent(car.name)
              }}
            />
          </div>
          <div className="car-spec-table">
            <div className="specs-grid">
              {car.specifications && Object.keys(car.specifications).length > 0 ? (
                Object.entries(car.specifications).map(([key, value]) => (
                  <div key={key} className="spec-item">
                    <span className="spec-label">{key}</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))
              ) : (
                <div className="spec-item">
                  <span className="spec-label">Chưa có thông số kỹ thuật</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CarDetailPage
