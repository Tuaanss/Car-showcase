import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { carAPI } from '../services/api'
import './NewCarsPage.css'

const NewCarsPage = () => {
  const [newCars, setNewCars] = useState([])
  const [selectedCar, setSelectedCar] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true)
        const allCars = await carAPI.getAllCars()
        
        // Format cars data và lấy 5 xe đầu tiên
        const formattedCars = allCars.slice(0, 5).map(car => ({
          ...car,
          image: car.images && car.images.length > 0 ? car.images[0] : null,
          thumbnail: car.images && car.images.length > 0 ? car.images[0] : null,
        }))
        
        setNewCars(formattedCars)
        if (formattedCars.length > 0) {
          setSelectedCar(formattedCars[0])
        }
      } catch (err) {
        console.error('Error fetching cars:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCars()
  }, [])

  return (
    <div className="new-cars-page">
      <div className="new-cars-hero">
        <h1>Xe mới nhất</h1>
        <p>Khám phá những mẫu xe mới nhất và công nghệ tiên tiến nhất</p>
      </div>

      {loading ? (
        <div className="new-cars-container">
          <div style={{ textAlign: 'center', padding: '3rem', gridColumn: '1 / -1' }}>
            Đang tải...
          </div>
        </div>
      ) : newCars.length > 0 && selectedCar ? (
        <div className="new-cars-container">
          <div className="new-cars-list">
            {newCars.map(car => {
              const carId = car._id || car.id
              const isActive = selectedCar && (selectedCar._id || selectedCar.id) === carId
              return (
                <div
                  key={carId}
                  className={`new-car-item ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedCar(car)}
                >
                  <h3>{car.name}</h3>
                  <p className="launch-date">Hãng: {car.brand || 'Chưa có'}</p>
                  <p className="price">{car.price || 'Liên hệ'}</p>
                </div>
              )
            })}
          </div>

          <div className="new-cars-display">
            <div className="car-display-image">
              <img 
                src={selectedCar.image || selectedCar.thumbnail || 'https://via.placeholder.com/800x600?text=' + encodeURIComponent(selectedCar.name)} 
                alt={selectedCar.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600?text=' + encodeURIComponent(selectedCar.name)
                }}
              />
            </div>
            <div className="car-display-info">
              <h2>{selectedCar.name}</h2>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Giá bán</span>
                  <span className="info-value">{selectedCar.price || 'Liên hệ'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Hãng</span>
                  <span className="info-value">{selectedCar.brand || 'Chưa có'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Danh mục</span>
                  <span className="info-value">{selectedCar.category || 'Chưa có'}</span>
                </div>
              </div>
              <Link to={`/cars/${selectedCar._id || selectedCar.id}`} className="contact-btn">
                Xem chi tiết
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="new-cars-container">
          <div style={{ textAlign: 'center', padding: '3rem', gridColumn: '1 / -1' }}>
            Chưa có xe mới
          </div>
        </div>
      )}
    </div>
  )
}

export default NewCarsPage
