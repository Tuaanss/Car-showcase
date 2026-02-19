import { useState, useEffect, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { carAPI } from '../services/api'
import './CarsPage.css'

const MAX_COMPARE_CARS = 3

const CarsPage = () => {
  const [searchParams] = useSearchParams()
  const [allCars, setAllCars] = useState([]) // Tất cả xe từ API
  const [cars, setCars] = useState([]) // Xe đã được filter
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  
  // Filter states
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [priceRange, setPriceRange] = useState([0, 100000000000]) // [min, max] in VND
  
  // Available options
  const [brands, setBrands] = useState([])
  const [categories, setCategories] = useState([])
  
  const [selectedCars, setSelectedCars] = useState([])
  const [compareCars, setCompareCars] = useState([])
  const compareTableRef = useRef(null)

  // Lấy car IDs từ URL params khi component mount
  useEffect(() => {
    const carIds = searchParams.get('ids')
    if (carIds) {
      const ids = carIds.split(',').map(id => parseInt(id.trim())).filter(id => !isNaN(id)).slice(0, MAX_COMPARE_CARS)
      if (ids.length > 0) {
        setSelectedCars(ids)
        // Scroll lên đầu trang sau khi set state
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 100)
      }
    }
  }, [searchParams])

  // Fetch cars từ API
  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const params = {}
        if (searchQuery) params.search = searchQuery
        
        const carsData = await carAPI.getAllCars(params)
        
        // Format cars data để có image và thumbnail
        const formattedCars = carsData.map(car => ({
          ...car,
          image: car.images && car.images.length > 0 ? car.images[0] : null,
          thumbnail: car.images && car.images.length > 0 ? car.images[0] : null,
        }))
        
        setAllCars(formattedCars)
        
        // Lấy danh sách brands và categories từ data
        const uniqueBrands = [...new Set(formattedCars.map(car => car.brand).filter(Boolean))].sort()
        const uniqueCategories = [...new Set(formattedCars.map(car => car.category).filter(Boolean))].sort()
        setBrands(uniqueBrands)
        setCategories(uniqueCategories)
        
        // Tính giá min/max và set initial price range
        const prices = formattedCars
          .map(car => parsePrice(car.price))
          .filter(p => p > 0)
        
        if (prices.length > 0) {
          const minPrice = Math.min(...prices)
          const maxPrice = Math.max(...prices)
          setPriceRange([minPrice, maxPrice])
        }
      } catch (err) {
        console.error('Error fetching cars:', err)
        setError('Không thể tải danh sách xe. Vui lòng thử lại sau.')
      } finally {
        setLoading(false)
      }
    }

    fetchCars()
  }, [searchQuery])

  // Filter cars based on selected filters
  useEffect(() => {
    let filtered = [...allCars]

    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(car => selectedBrands.includes(car.brand))
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(car => selectedCategories.includes(car.category))
    }

    // Filter by price range
    filtered = filtered.filter(car => {
      const price = parsePrice(car.price)
      if (price === 0) return true
      return price >= priceRange[0] && price <= priceRange[1]
    })

    setCars(filtered)
  }, [allCars, selectedBrands, selectedCategories, priceRange])

  // Load thông tin các xe được chọn để so sánh
  useEffect(() => {
    if (selectedCars.length > 0) {
      const loadCompareCars = async () => {
        try {
          const carsData = await Promise.all(
            selectedCars.map(id => carAPI.getCarById(id))
          )
          setCompareCars(carsData)
          // Scroll đến bảng so sánh khi chọn xe thứ 2
          if (carsData.length >= 2) {
            setTimeout(() => {
              if (compareTableRef.current) {
                compareTableRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }, 200)
          }
        } catch (err) {
          console.error('Error loading compare cars:', err)
        }
      }
      loadCompareCars()
    } else {
      setCompareCars([])
    }
  }, [selectedCars])

  const handleCompare = (carId, e) => {
    e.preventDefault()
    e.stopPropagation()
    
    const id = typeof carId === 'string' ? parseInt(carId) : carId
    
    if (selectedCars.includes(id)) {
      // Nếu đã có, xóa khỏi danh sách
      setSelectedCars(selectedCars.filter(cid => cid !== id))
      return
    }
    
    if (selectedCars.length >= MAX_COMPARE_CARS) {
      alert(`Bạn chỉ có thể so sánh tối đa ${MAX_COMPARE_CARS} xe cùng lúc`)
      return
    }
    
    // Thêm vào danh sách
    setSelectedCars([...selectedCars, id])
  }

  const handleRemoveCar = (carId) => {
    setSelectedCars(selectedCars.filter(id => id !== carId))
  }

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

  // Helper function to parse price from formatted string or number
  const parsePrice = (price) => {
    if (!price) return 0
    // If it's already a number, return it
    if (typeof price === 'number') return price
    // Otherwise, extract numbers from string
    const priceStr = price.toString().replace(/[^\d]/g, '')
    const priceNum = parseInt(priceStr)
    return isNaN(priceNum) ? 0 : priceNum
  }
  
  // Helper function to format number to "X.XXX.XXX VNĐ"
  const formatPriceDisplay = (num) => {
    if (!num || num === 0) return '0 VNĐ'
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' VNĐ'
  }

  const handleBrandToggle = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    )
  }

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const handlePriceRangeChange = (e, index) => {
    const value = parseInt(e.target.value)
    setPriceRange(prev => {
      const newRange = [...prev]
      newRange[index] = value
      // Đảm bảo min <= max
      if (index === 0 && value > prev[1]) {
        newRange[1] = value
      } else if (index === 1 && value < prev[0]) {
        newRange[0] = value
      }
      return newRange
    })
  }

  // Get min/max price from all cars for slider
  const getPriceRangeForSlider = () => {
    const prices = allCars
      .map(car => parsePrice(car.price))
      .filter(p => p > 0)
    if (prices.length === 0) return [0, 100000000000]
    return [Math.min(...prices), Math.max(...prices)]
  }
  
  const priceRangeForSlider = getPriceRangeForSlider()

  const handleResetFilters = () => {
    setSelectedBrands([])
    setSelectedCategories([])
    setPriceRange(priceRangeForSlider)
  }

  return (
    <div className="cars-page">
      <div className="cars-hero">
        <h1>Các loại xe</h1>
        <p>Khám phá bộ sưu tập xe hơi đa dạng của chúng tôi</p>
      </div>

      {/* Bảng so sánh */}
      {compareCars.length >= 1 && (
        <div ref={compareTableRef} className="compare-table-section-top">
          <div className="compare-table-wrapper-top">
            <table className="compare-table-top">
              <thead>
                <tr>
                  <th className="spec-label-col-top"></th>
                  {compareCars.map((car) => (
                    <th key={car.id} className="car-data-col-top">
                      <div className="compare-car-header-top">
                        <button
                          className="remove-compare-car-btn"
                          onClick={() => handleRemoveCar(car.id)}
                          aria-label="Xóa xe"
                        >
                          ×
                        </button>
                        <div className="compare-car-image-wrapper-top">
                          <img
                            src={car.images && car.images.length > 0 ? car.images[0] : 'https://via.placeholder.com/300x200'}
                            alt={car.name}
                            className="compare-car-image-top"
                          />
                        </div>
                        <h3 className="compare-car-name-top">{car.name}</h3>
                      </div>
                    </th>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <th className="car-data-col-top empty-col-top"></th>
                  )}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="spec-label-col-top">Giá</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col-top">{car.price || '-'}</td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col-top empty-col-top">-</td>
                  )}
                </tr>
                
                <tr>
                  <td className="spec-label-col-top">Hãng</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col-top">{car.brand || '-'}</td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col-top empty-col-top">-</td>
                  )}
                </tr>
                
                <tr>
                  <td className="spec-label-col-top">Danh mục</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col-top">{car.category || '-'}</td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col-top empty-col-top">-</td>
                  )}
                </tr>

                {/* Thông số kỹ thuật */}
                {getAllSpecKeys().length > 0 && (
                  <>
                    {getAllSpecKeys().map((key) => (
                      <tr key={key}>
                        <td className="spec-label-col-top">{key}</td>
                        {compareCars.map((car) => (
                          <td key={car.id} className="car-data-col-top">{getSpecValue(car, key)}</td>
                        ))}
                        {selectedCars.length < MAX_COMPARE_CARS && (
                          <td className="car-data-col-top empty-col-top">-</td>
                        )}
                      </tr>
                    ))}
                  </>
                )}

                {/* Mô tả */}
                <tr>
                  <td className="spec-label-col-top">Mô tả</td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col-top description-cell-top">
                      {car.description || '-'}
                    </td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col-top empty-col-top">-</td>
                  )}
                </tr>

                {/* Nút khám phá */}
                <tr className="explore-row-top">
                  <td className="spec-label-col-top"></td>
                  {compareCars.map((car) => (
                    <td key={car.id} className="car-data-col-top">
                      <Link to={`/cars/${car.id}`} className="explore-btn-top">
                        &gt; Khám Phá
                      </Link>
                    </td>
                  ))}
                  {selectedCars.length < MAX_COMPARE_CARS && (
                    <td className="car-data-col-top empty-col-top"></td>
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="cars-container">
        <div className="cars-filters">
          <div className="filter-header">
            <h2 className="filter-title">Chọn lọc bởi:</h2>
            <button className="reset-filter-btn" onClick={handleResetFilters}>
              <span>↻</span> Reset Selection
            </button>
          </div>

          <div className="filters-grid">
            {/* Filter by Brand */}
            <div className="filter-section">
              <h3 className="filter-section-title">Hãng</h3>
              <div className="filter-checkboxes">
                {brands.map(brand => (
                  <label key={brand} className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandToggle(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter by Category */}
            <div className="filter-section">
              <h3 className="filter-section-title">Kiểu xe</h3>
              <div className="filter-checkboxes">
                {categories.map(category => (
                  <label key={category} className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                    />
                    <span>{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter by Price */}
            <div className="filter-section">
              <h3 className="filter-section-title">Mức giá (VNĐ)</h3>
              <div className="price-filter">
                <div className="price-range-display">
                  {formatPriceDisplay(priceRange[0])} - {formatPriceDisplay(priceRange[1])}
                </div>
                <div 
                  className="price-slider-container"
                  style={{
                    '--slider-left': `${priceRangeForSlider[1] - priceRangeForSlider[0] > 0 ? ((priceRange[0] - priceRangeForSlider[0]) / (priceRangeForSlider[1] - priceRangeForSlider[0])) * 100 : 0}%`,
                    '--slider-right': `${priceRangeForSlider[1] - priceRangeForSlider[0] > 0 ? ((priceRange[1] - priceRangeForSlider[0]) / (priceRangeForSlider[1] - priceRangeForSlider[0])) * 100 : 100}%`
                  }}
                >
                  <input
                    type="range"
                    min={priceRangeForSlider[0]}
                    max={priceRangeForSlider[1]}
                    value={priceRange[0]}
                    onChange={(e) => handlePriceRangeChange(e, 0)}
                    className="price-slider price-slider-min"
                  />
                  <input
                    type="range"
                    min={priceRangeForSlider[0]}
                    max={priceRangeForSlider[1]}
                    value={priceRange[1]}
                    onChange={(e) => handlePriceRangeChange(e, 1)}
                    className="price-slider price-slider-max"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cars-grid">
          {loading ? (
            <div className="no-results">
              <p>Đang tải danh sách xe...</p>
            </div>
          ) : error ? (
            <div className="no-results">
              <p>{error}</p>
            </div>
          ) : cars.length > 0 ? (
            cars.map(car => {
              const carId = car._id || car.id
              const isSelected = selectedCars.includes(carId)
              return (
                <div key={carId} className={`car-card ${isSelected ? 'car-card-compared' : ''}`}>
                  <Link to={`/cars/${carId}`} className="car-card-link">
                    <div className="car-image-container">
                      <img 
                        src={car.thumbnail || car.image || 'https://via.placeholder.com/400x300?text=' + encodeURIComponent(car.name)} 
                        alt={car.name}
                        className="car-image"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=' + encodeURIComponent(car.name)
                        }}
                      />
                    </div>
                    <div className="car-info">
                      <h3>{car.name}</h3>
                      <p className="car-category">{car.category || 'Chưa phân loại'}</p>
                      <p className="car-price">{car.price || 'Liên hệ'}</p>
                    </div>
                  </Link>
                  <div className="car-actions">
                    <Link 
                      to={`/cars/${carId}`}
                      className="car-action-btn car-action-explore"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="car-action-icon">&gt;</span>
                      <span>Khám phá</span>
                    </Link>
                    <button
                      className={`car-action-btn car-action-compare ${isSelected ? 'selected' : ''}`}
                      onClick={(e) => handleCompare(carId, e)}
                    >
                      <span className="car-action-icon">↔</span>
                      <span>{isSelected ? 'Hủy bỏ' : 'So sánh'}</span>
                    </button>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="no-results">
              <p>Không tìm thấy xe nào phù hợp với tiêu chí của bạn.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CarsPage
