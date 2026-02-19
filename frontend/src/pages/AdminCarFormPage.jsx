import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { carAPI } from '../services/api'
import './AdminCarFormPage.css'

const AdminCarFormPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '',
    price: '',
    description: '',
    images: '',
    modelPath: '',
    sketchfabUrl: '',
    videoUrl: '',
    specifications: ''
  })

  const [specsInput, setSpecsInput] = useState('')

  useEffect(() => {
    // Kiểm tra quyền admin
    const stored = localStorage.getItem('webxeUser')
    if (!stored) {
      navigate('/login')
      return
    }

    try {
      const userData = JSON.parse(stored)
      setUser(userData)
      
      if (userData.role !== 'admin') {
        navigate('/admin')
        return
      }
    } catch {
      navigate('/login')
      return
    }

    // Load dữ liệu xe nếu đang sửa
    if (isEdit && id) {
      loadCarData()
    }
  }, [id, isEdit, navigate])

  const loadCarData = async () => {
    try {
      setLoading(true)
      const car = await carAPI.getCarById(id)
      
      setFormData({
        name: car.name || '',
        brand: car.brand || '',
        category: car.category || '',
        price: car.price || '',
        description: car.description || '',
        images: Array.isArray(car.images) ? car.images.join('\n') : '',
        modelPath: car.modelPath || '',
        sketchfabUrl: car.sketchfabUrl || '',
        videoUrl: car.videoUrl || '',
        specifications: ''
      })
      
      // Parse specifications
      if (car.specifications && typeof car.specifications === 'object') {
        const specsArray = Object.entries(car.specifications).map(([key, value]) => `${key}: ${value}`)
        setSpecsInput(specsArray.join('\n'))
      }
    } catch (err) {
      console.error('Error loading car:', err)
      setError('Không thể tải thông tin xe')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const parseSpecifications = (input) => {
    const specs = {}
    if (!input.trim()) return specs
    
    const lines = input.split('\n').filter(line => line.trim())
    lines.forEach(line => {
      const colonIndex = line.indexOf(':')
      if (colonIndex > 0) {
        const key = line.substring(0, colonIndex).trim()
        const value = line.substring(colonIndex + 1).trim()
        if (key && value) {
          specs[key] = value
        }
      }
    })
    return specs
  }

  const parseImages = (input) => {
    if (!input.trim()) return []
    return input.split('\n').map(url => url.trim()).filter(url => url)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.name.trim()) {
      setError('Vui lòng nhập tên xe')
      return
    }

    try {
      setLoading(true)

      const carData = {
        name: formData.name.trim(),
        brand: formData.brand.trim() || null,
        category: formData.category.trim() || null,
        price: formData.price.trim() || null,
        description: formData.description.trim() || null,
        images: parseImages(formData.images),
        modelPath: formData.modelPath.trim() || null,
        sketchfabUrl: formData.sketchfabUrl.trim() || null,
        videoUrl: formData.videoUrl.trim() || null,
        specifications: parseSpecifications(specsInput)
      }

      if (isEdit) {
        await carAPI.updateCar(id, carData)
        alert('Cập nhật xe thành công!')
      } else {
        await carAPI.createCar(carData)
        alert('Thêm xe thành công!')
      }

      navigate('/admin?tab=cars', { replace: true })
    } catch (err) {
      console.error('Error saving car:', err)
      setError(err.message || 'Không thể lưu xe')
    } finally {
      setLoading(false)
    }
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <div className="admin-car-form-page">
      <div className="admin-car-form-container">
        <div className="admin-car-form-header">
          <h1>{isEdit ? 'Sửa thông tin xe' : 'Thêm xe mới'}</h1>
          <button className="btn-back" onClick={() => navigate('/admin?tab=cars', { replace: true })}>
            ← Quay lại
          </button>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-car-form">
          <div className="form-section">
            <h2>Thông tin cơ bản</h2>
            
            <div className="form-group">
              <label htmlFor="name">
                Tên xe <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Ví dụ: Porsche 911"
              />
            </div>

            <div className="form-group">
              <label htmlFor="brand">Hãng</label>
              <input
                type="text"
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Ví dụ: Porsche"
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Danh mục</label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Ví dụ: Thể thao"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Giá</label>
              <input
                type="text"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Ví dụ: 5.000.000.000 VNĐ"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Mô tả</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Mô tả về xe..."
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Hình ảnh</h2>
            <div className="form-group">
              <label htmlFor="images">
                URLs hình ảnh (mỗi URL một dòng)
              </label>
              <textarea
                id="images"
                name="images"
                value={formData.images}
                onChange={handleChange}
                rows="4"
                placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Thông số kỹ thuật</h2>
            <div className="form-group">
              <label htmlFor="specifications">
                Thông số (định dạng: Tên thông số: Giá trị, mỗi dòng một thông số)
              </label>
              <textarea
                id="specifications"
                value={specsInput}
                onChange={(e) => setSpecsInput(e.target.value)}
                rows="8"
                placeholder="Công suất: 450 PS&#10;Tốc độ tối đa: 320 km/h&#10;Tăng tốc 0-100: 3.5 giây"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Media khác</h2>
            
            <div className="form-group">
              <label htmlFor="modelPath">Đường dẫn file 3D model</label>
              <input
                type="text"
                id="modelPath"
                name="modelPath"
                value={formData.modelPath}
                onChange={handleChange}
                placeholder="Ví dụ: /models/car.glb"
              />
            </div>

            <div className="form-group">
              <label htmlFor="sketchfabUrl">Sketchfab URL</label>
              <input
                type="url"
                id="sketchfabUrl"
                name="sketchfabUrl"
                value={formData.sketchfabUrl}
                onChange={handleChange}
                placeholder="https://sketchfab.com/..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="videoUrl">Video URL</label>
              <input
                type="url"
                id="videoUrl"
                name="videoUrl"
                value={formData.videoUrl}
                onChange={handleChange}
                placeholder="https://youtube.com/... hoặc https://vimeo.com/..."
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate('/admin?tab=cars', { replace: true })}
              disabled={loading}
            >
              Hủy
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Đang lưu...' : (isEdit ? 'Cập nhật' : 'Thêm xe')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdminCarFormPage

