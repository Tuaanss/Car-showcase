import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { carAPI } from '../services/api'
import './ComparePage.css'

const MAX_COMPARE_CARS = 3

const ComparePage = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [cars, setCars] = useState([])
  const [selectedCars, setSelectedCars] = useState([])
  const [compareCars, setCompareCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCarSelector, setShowCarSelector] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Lấy car IDs từ URL params
  useEffect(() => {
    const carIds = searchParams.get('ids')
    if (carIds) {
      const ids = carIds.split(',').map(id => parseInt(id.trim())).filter(id => !isNaN(id)).slice(0, MAX_COMPARE_CARS)
      if (ids.length > 0) {
        setSelectedCars(ids)
      }
    }
  }, [searchParams])

  // Load danh sách xe
  useEffect(() => {
    loadCars()
  }, [])

  // Load thông tin các xe được chọn để so sánh
  useEffect(() => {
    if (selectedCars.length > 0) {
      loadCompareCars()
      // Cập nhật URL
      const ids = selectedCars.join(',')
      navigate(`/compare?ids=${ids}`, { replace: true })
    } else {
      setCompareCars([])
    }
  }, [selectedCars, navigate])

  // Đóng dropdown khi click bên ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showCarSelector && !event.target.closest('.compare-select-section')) {
        setShowCarSelector(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showCarSelector])

  const loadCars = async () => {
    try {
      setLoading(true)
      setError('')
      const carsData = await carAPI.getAllCars()
      setCars(carsData)
    } catch (err) {
      console.error('Error loading cars:', err)
      setError('Không thể tải danh sách xe')
    } finally {
      setLoading(false)
    }
  }

  const loadCompareCars = async () => {
    try {
      const carsData = await Promise.all(
        selectedCars.map(id => carAPI.getCarById(id))
      )
      setCompareCars(carsData)
    } catch (err) {
      console.error('Error loading compare cars:', err)
      setError('Không thể tải thông tin xe để so sánh')
    }
  }

  const handleSelectCar = (carId) => {
    if (selectedCars.includes(carId)) {
      return // Không cho phép chọn lại
    }
    
    if (selectedCars.length >= MAX_COMPARE_CARS) {
      alert(`Bạn chỉ có thể so sánh tối đa ${MAX_COMPARE_CARS} xe cùng lúc`)
      return
    }
    
    setSelectedCars([...selectedCars, carId])
    setShowCarSelector(false)
    setSearchQuery('')
  }

  const handleRemoveCar = (carId) => {
    setSelectedCars(selectedCars.filter(id => id !== carId))
  }

  const filteredCars = cars.filter(car => {
    if (selectedCars.includes(car.id)) return false // Không hiển thị xe đã chọn
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      car.name?.toLowerCase().includes(query) ||
      car.brand?.toLowerCase().includes(query) ||
      car.category?.toLowerCase().includes(query)
    )
  })

  // Lấy tất cả các keys từ specifications của tất cả xe
  const getAllSpecKeys = () => {
    const allKeys = new Set()
    compareCars.forEach(car => {
      if (car.specifications && typeof car.specifications === 'object') {
        Object.keys(car.specifications).forEach(key => allKeys.add(key))
      }
    })
    return Array.from(allKeys).sort()
  }

  const getSpecValue = (car, key) => {
    if (!car.specifications || typeof car.specifications !== 'object') return '-'
    return car.specifications[key] || '-'
  }

  return (
    <div className="compare-page">
      <div className="compare-header">
        <h1>So sánh xe</h1>
        <p>Chọn và so sánh thông số kỹ thuật của các mẫu xe</p>
      </div>

      {/* Phần chọn xe */}
      <div className="compare-select-section">
        <h2 className="compare-select-title">Chọn tối đa {MAX_COMPARE_CARS} dòng xe để so sánh:</h2>
        <div className="compare-cars-selector">
          {compareCars.map((car, index) => (
            <div key={car.id} className="selected-car-box">
              <button
                className="remove-car-icon"
                onClick={() => handleRemoveCar(car.id)}
                aria-label="Xóa xe"
              >
                ×
              </button>
              <div className="selected-car-image-box">
                <img
                  src={car.images && car.images.length > 0 ? car.images[0] : 'https://via.placeholder.com/300x200'}
                  alt={car.name}
                />
              </div>
              <h3 className="selected-car-name">{car.name}</h3>
            </div>
          ))}
          
          {selectedCars.length < MAX_COMPARE_CARS && (
            <div 
              className="add-car-box"
              onClick={() => setShowCarSelector(!showCarSelector)}
            >
              <div className="add-car-icon">+</div>
              <span>Chọn dòng xe</span>
            </div>
          )}
        </div>

        {/* Dropdown chọn xe */}
        {showCarSelector && (
          <div className="car-selector-dropdown">
            <div className="car-selector-search">
              <input
                type="text"
                placeholder="Tìm kiếm xe..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input-selector"
              />
            </div>
            <div className="car-selector-list">
              {filteredCars.length === 0 ? (
                <div className="no-cars-message">Không tìm thấy xe nào</div>
              ) : (
                filteredCars.slice(0, 10).map((car) => (
                  <div
                    key={car.id}
                    className="car-selector-item"
                    onClick={() => handleSelectCar(car.id)}
                  >
                    <img
                      src={car.images && car.images.length > 0 ? car.images[0] : 'https://via.placeholder.com/100'}
                      alt={car.name}
                      className="car-selector-image"
                    />
                    <div className="car-selector-info">
                      <h4>{car.name}</h4>
                      <p>{car.brand} - {car.category}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bảng so sánh */}
      {compareCars.length >= 2 && (
        <div className="compare-table-section">
          <div className="compare-table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="spec-label-col">Thông số</th>
                  {compareCars.map((car) => (
                    <th key={car.id} className="car-data-col">
                      <div className="compare-car-header-new">
                        <div className="compare-car-image-wrapper">
                          <img
                            src={car.images && car.images.length > 0 ? car.images[0] : 'https://via.placeholder.com/300x200'}
                            alt={car.name}
                            className="compare-car-image-new"
                          />
                        </div>
                        <h3 className="compare-car-name-new">{car.name}</h3>
                      </div>
                    </th>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <th className="car-data-col empty-col"></th>
                  )}
                </tr>
              </thead>
              <tbody>
                {/* Thông tin cơ bản */}
                <tr className="spec-category-row">
                  <td className="spec-label-col spec-category-label">Thông tin cơ bản</td>
                  {compareCars.map(() => (
                    <td key={Math.random()} className="car-data-col"></td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col empty-col"></td>
                  )}
                </tr>
                
                <tr>
                  <td className="spec-label-col">Giá</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col">{car.price || '-'}</td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col empty-col">-</td>
                  )}
                </tr>
                
                <tr>
                  <td className="spec-label-col">Hãng</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col">{car.brand || '-'}</td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col empty-col">-</td>
                  )}
                </tr>
                
                <tr>
                  <td className="spec-label-col">Danh mục</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col">{car.category || '-'}</td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col empty-col">-</td>
                  )}
                </tr>

                {/* Thông số kỹ thuật */}
                {getAllSpecKeys().length > 0 && (
                  <>
                    <tr className="spec-category-row">
                      <td className="spec-label-col spec-category-label">Thông số kỹ thuật</td>
                      {compareCars.map(() => (
                        <td key={Math.random()} className="car-data-col"></td>
                      ))}
                      {selectedCars.length < MAX_COMPARE_CARS && (
                        <td className="car-data-col empty-col"></td>
                      )}
                    </tr>
                    {getAllSpecKeys().map((key) => (
                      <tr key={key}>
                        <td className="spec-label-col">{key}</td>
                        {compareCars.map((car) => (
                          <td key={car.id} className="car-data-col">{getSpecValue(car, key)}</td>
                        ))}
                        {selectedCars.length < MAX_COMPARE_CARS && (
                          <td className="car-data-col empty-col">-</td>
                        )}
                      </tr>
                    ))}
                  </>
                )}

                {/* Mô tả */}
                <tr className="spec-category-row">
                  <td className="spec-label-col spec-category-label">Mô tả</td>
                  {compareCars.map(() => (
                    <td key={Math.random()} className="car-data-col"></td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col empty-col"></td>
                  )}
                </tr>
                <tr>
                  <td className="spec-label-col">Mô tả</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col description-cell">
                      {car.description || '-'}
                    </td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col empty-col">-</td>
                  )}
                </tr>

                {/* Nút khám phá */}
                <tr className="explore-row">
                  <td className="spec-label-col"></td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col">
                      <Link to={`/cars/${car.id}`} className="explore-btn">
                        &gt; Khám Phá
                      </Link>
                    </td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col empty-col"></td>
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {compareCars.length < 2 && (
        <div className="compare-prompt">
          <p>Chọn ít nhất 2 xe để so sánh</p>
        </div>
      )}
    </div>
  )
}

export default ComparePage
