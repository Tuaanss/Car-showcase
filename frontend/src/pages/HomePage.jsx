import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Car3DViewer from '../components/Car3DViewer'
import { carAPI } from '../services/api'
import './HomePage.css'

const HomePage = () => {
  const navigate = useNavigate()
  const [featuredCars, setFeaturedCars] = useState([])
  const [affordableCars, setAffordableCars] = useState([])
  const [loading, setLoading] = useState(true)
  const sliderRef = useRef(null)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true)
        const allCars = await carAPI.getAllCars()
        
        // Format cars data
        const formattedCars = allCars.map(car => ({
          ...car,
          image: car.images && car.images.length > 0 ? car.images[0] : null,
          thumbnail: car.images && car.images.length > 0 ? car.images[0] : null,
        }))

        // Lấy 4 xe đầu tiên làm featured cars
        setFeaturedCars(formattedCars.slice(0, 4))

        // Lọc xe tốt trong tầm giá (giá dưới 2 tỷ, sắp xếp theo giá tăng dần)
        const parsePrice = (price) => {
          if (!price) return Infinity
          if (typeof price === 'number') return price
          const priceStr = price.toString().replace(/[^\d]/g, '')
          return parseInt(priceStr) || Infinity
        }

        const affordable = formattedCars
          .map(car => ({
            ...car,
            priceValue: parsePrice(car.price)
          }))
          .filter(car => car.priceValue < 2000000000 && car.priceValue !== Infinity)
          .sort((a, b) => a.priceValue - b.priceValue)
          .slice(0, 4) // Lấy 4 xe đầu

        setAffordableCars(affordable)
      } catch (err) {
        console.error('Error fetching cars:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCars()
  }, [])

  const handleCompare = (carId, e) => {
    e.preventDefault()
    e.stopPropagation()
    navigate(`/cars?ids=${carId}`)
  }

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-label">PREMIUM AUTOMOTIVE SHOWCASE</p>
            <h1 className="hero-title">KHÁM PHÁ XE HƠI ĐỈNH CAO</h1>
            <p className="hero-description">
              Trải nghiệm công nghệ 3D tiên tiến. Khám phá từng chi tiết với mô hình 3D tương tác,
              được thiết kế để mang đến trải nghiệm chân thực nhất.
            </p>
            <div className="hero-buttons">
              <Link to="/cars" className="btn btn-primary">
                Xem các loại xe
              </Link>
              <Link to="/new-cars" className="btn btn-secondary">
                Xe mới nhất
              </Link>
            </div>
          </div>

          <div className="hero-3d">
            {/* 
              Thay đổi modelPath thành đường dẫn file model của bạn
              Ví dụ: "/models/my-car.glb"
              Đặt file model vào thư mục: frontend/public/models/
            */}
            <Car3DViewer 
              modelPath="/models/mclaren_600lt.glb"
              autoRotate={true} 
              rotationSpeed={0.2}
              enableControls={true}
              scale={190}
              position={[0, -1, 0]}
              cameraPosition={[5, 2, 9]}
              fov={50}
            />
            <div className="smoke-effect"></div>
          </div>
        </div>

        <div className="hero-features">
          <div className="feature-item">
            <span className="feature-badge">TUV Approved</span>
          </div>
          <div className="feature-item">
            <span className="feature-badge">Premium Quality</span>
          </div>
          <div className="feature-item">
            <span className="feature-badge">3D Interactive</span>
          </div>
        </div>

        <div className="scroll-indicator">
          <span>Scroll</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-banner">
          <div className="section-banner-overlay"></div>
          <div className="section-banner-content">
            <h2 className="section-banner-title">XE NỔI BẬT</h2>
            <Link to="/cars" className="section-banner-btn">Khám phá ngay</Link>
          </div>
        </div>
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>Đang tải...</div>
          ) : featuredCars.length > 0 ? (
            <div className="featured-grid">
              {featuredCars.map((car) => {
                const carId = car._id || car.id
                return (
                  <div key={carId} className="featured-card">
                    <Link to={`/cars/${carId}`} className="featured-card-link">
                      <div className="featured-image">
                        <img 
                          src={car.thumbnail || car.image || 'https://via.placeholder.com/600x400?text=' + encodeURIComponent(car.name)} 
                          alt={car.name}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/600x400?text=' + encodeURIComponent(car.name)
                          }}
                        />
                      </div>
                      <div className="featured-info">
                        <h3>{car.name}</h3>
                        <p className="featured-price">{car.price || 'Liên hệ'}</p>
                        <p className="featured-brand">{car.brand ? `${car.brand}${car.category ? ' - ' + car.category : ''}` : ''}</p>
                      </div>
                    </Link>
                    <div className="featured-actions">
                      <Link 
                        to={`/cars/${carId}`}
                        className="featured-action-btn featured-action-explore"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="featured-action-icon">&gt;</span>
                        <span>Khám phá</span>
                      </Link>
                      <button
                        className="featured-action-btn featured-action-compare"
                        onClick={(e) => handleCompare(carId, e)}
                      >
                        <span className="featured-action-icon">↔</span>
                        <span>So sánh</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem' }}>Chưa có xe nổi bật</div>
          )}
        </div>
      </section>

      <section className="affordable-section">
        <div className="section-banner">
          <div className="section-banner-overlay"></div>
          <div className="section-banner-content">
            <h2 className="section-banner-title">XE TỐT TRONG TẦM GIÁ</h2>
            <Link to="/cars" className="section-banner-btn">Khám phá ngay</Link>
          </div>
        </div>
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>Đang tải...</div>
          ) : affordableCars.length > 0 ? (
            <div className="affordable-grid">
                {affordableCars.map((car) => {
                  const carId = car._id || car.id
                  return (
                    <div key={carId} className="affordable-card">
                      <Link to={`/cars/${carId}`} className="affordable-card-link">
                        <div className="affordable-image">
                          <img 
                            src={car.thumbnail || car.image || 'https://via.placeholder.com/400x300?text=' + encodeURIComponent(car.name)} 
                            alt={car.name}
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/400x300?text=' + encodeURIComponent(car.name)
                            }}
                          />
                        </div>
                        <div className="affordable-info">
                          <h3>{car.name}</h3>
                          <p className="affordable-price">{car.price || 'Liên hệ'}</p>
                          <p className="affordable-brand">{car.brand || ''}</p>
                        </div>
                      </Link>
                      <div className="affordable-actions">
                        <Link 
                          to={`/cars/${carId}`}
                          className="affordable-action-btn affordable-action-explore"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="affordable-action-icon">&gt;</span>
                          <span>Khám phá</span>
                        </Link>
                        <button
                          className="affordable-action-btn affordable-action-compare"
                          onClick={(e) => handleCompare(carId, e)}
                        >
                          <span className="affordable-action-icon">↔</span>
                          <span>So sánh</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem' }}>Chưa có xe trong tầm giá</div>
          )}
        </div>
      </section>
    </div>
  )
}

export default HomePage
