import { useState, useEffect } from 'react'
import { ratingAPI } from '../services/api'
import './Rating.css'

const Rating = ({ carId, onRatingChange }) => {
  const [userRating, setUserRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [stats, setStats] = useState({ averageRating: 0, totalRatings: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (carId) {
      loadRatingStats()
      loadMyRating()
    }
  }, [carId])

  const loadRatingStats = async () => {
    try {
      const data = await ratingAPI.getCarRatingStats(carId)
      setStats(data || { averageRating: 0, totalRatings: 0 })
    } catch (err) {
      console.error('Error loading rating stats:', err)
      // Nếu lỗi 404 hoặc bảng chưa tồn tại, set stats về 0
      if (err.status === 404) {
        setStats({ averageRating: 0, totalRatings: 0 })
      }
    }
  }

  const loadMyRating = async () => {
    try {
      const user = localStorage.getItem('webxeUser')
      if (!user) {
        setUserRating(0)
        return
      }
      const data = await ratingAPI.getMyRating(carId)
      if (data && data.rating) {
        setUserRating(data.rating.rating)
      } else {
        setUserRating(0)
      }
    } catch (err) {
      // User chưa đăng nhập, chưa đánh giá, hoặc bảng chưa tồn tại
      console.warn('Could not load user rating:', err.message)
      setUserRating(0)
    }
  }

  const handleRatingClick = async (rating) => {
    const token = localStorage.getItem('webxeUser')
    if (!token) {
      setError('Vui lòng đăng nhập để đánh giá')
      setTimeout(() => setError(null), 3000)
      return
    }

    try {
      setLoading(true)
      setError(null)
      await ratingAPI.submitRating(carId, rating)
      setUserRating(rating)
      await loadRatingStats()
      if (onRatingChange) {
        onRatingChange(rating)
      }
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra khi đánh giá')
      setTimeout(() => setError(null), 3000)
    } finally {
      setLoading(false)
    }
  }

  if (!carId) return null

  return (
    <div className="rating-container">
      <div className="rating-stars">
        <span className="rating-label">Đánh giá:</span>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className={`star-btn ${star <= (hoverRating || userRating) ? 'active' : ''}`}
            onClick={() => handleRatingClick(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            disabled={loading}
            title={`${star} sao`}
          >
            ★
          </button>
        ))}
      </div>
      
      {stats.totalRatings > 0 && (
        <div className="rating-stats">
          <span className="average-rating">
            {stats.averageRating.toFixed(1)} / 5.0
          </span>
          <span className="total-ratings">
            ({stats.totalRatings} đánh giá)
          </span>
        </div>
      )}
      
      {error && <div className="rating-error">{error}</div>}
    </div>
  )
}

export default Rating

