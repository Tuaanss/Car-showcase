const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Helper function để fetch API
const fetchAPI = async (endpoint, options = {}) => {
  try {
    // Tách headers và các options khác
    const { headers: customHeaders, ...restOptions } = options
    
    // Merge headers - đảm bảo Content-Type luôn được set
    const headers = {
      'Content-Type': 'application/json',
      ...customHeaders,
    }
    
    console.log('📤 [fetchAPI] Request config:', {
      endpoint: `${API_BASE_URL}${endpoint}`,
      method: restOptions.method || 'GET',
      headers,
      hasBody: !!restOptions.body,
      bodyPreview: restOptions.body ? (typeof restOptions.body === 'string' ? restOptions.body.substring(0, 100) : 'Not a string') : 'No body'
    })
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...restOptions,
      headers,
    })

    if (!response.ok) {
      // Thử parse error message từ response
      let errorMessage = `HTTP error! status: ${response.status}`
      let errorData = null
      try {
        const text = await response.text()
        if (text) {
          errorData = JSON.parse(text)
          errorMessage = errorData.message || errorMessage
        }
      } catch {
        // Nếu không parse được JSON, dùng status text
        errorMessage = `Lỗi ${response.status}: ${response.statusText || 'Bad Request'}`
      }
      
      const error = new Error(errorMessage)
      error.response = response
      error.status = response.status
      error.data = errorData
      throw error
    }

    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Helper để lấy token từ localStorage
const getToken = () => {
  const user = localStorage.getItem('webxeUser')
  if (user) {
    try {
      const userData = JSON.parse(user)
      return userData.token
    } catch {
      return null
    }
  }
  return null
}

// Car API
export const carAPI = {
  // Lấy danh sách tất cả xe
  getAllCars: async (params = {}) => {
    const queryParams = new URLSearchParams()
    if (params.search) queryParams.append('search', params.search)
    if (params.category) queryParams.append('category', params.category)
    
    const queryString = queryParams.toString()
    const endpoint = `/cars${queryString ? `?${queryString}` : ''}`
    return fetchAPI(endpoint)
  },

  // Lấy thông tin chi tiết một xe
  getCarById: async (id) => {
    return fetchAPI(`/cars/${id}`)
  },

  // Admin: Tạo xe mới
  createCar: async (carData) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI('/cars', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(carData),
    })
  },

  // Admin: Cập nhật xe
  updateCar: async (id, carData) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI(`/cars/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(carData),
    })
  },

  // Admin: Xóa xe
  deleteCar: async (id) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI(`/cars/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  },
}

// Auth API
export const authAPI = {
  // Đăng ký
  register: async (name, email, password) => {
    return fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    })
  },

  // Đăng nhập
  login: async (email, password) => {
    return fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  // Lấy thông tin user hiện tại
  getMe: async () => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  },

  // Cập nhật thông tin user
  updateProfile: async (name, phone, address) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI('/auth/profile', {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, phone, address }),
    })
  },
}

// Booking API
export const bookingAPI = {
  // Tạo booking
  createBooking: async (carId, type, date, timeSlot) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    // Validate và chuẩn bị dữ liệu
    if (!carId || (typeof carId !== 'number' && isNaN(parseInt(carId)))) {
      throw new Error('carId không hợp lệ')
    }
    if (!type || (type !== 'consult' && type !== 'test-drive')) {
      throw new Error('type không hợp lệ')
    }
    if (!date || typeof date !== 'string') {
      throw new Error('date không hợp lệ')
    }
    if (!timeSlot || typeof timeSlot !== 'string') {
      throw new Error('timeSlot không hợp lệ')
    }
    
    // Đảm bảo carId là number
    const bookingData = {
      carId: typeof carId === 'string' ? parseInt(carId, 10) : carId,
      type: type,
      date: date,
      timeSlot: timeSlot,
    }
    
    console.log('📤 [API] Sending booking data:', bookingData)
    console.log('📤 [API] Booking data stringified:', JSON.stringify(bookingData))
    
    return fetchAPI('/bookings', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(bookingData),
    })
  },

  // Lấy danh sách booking của user
  getMyBookings: async () => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI('/bookings/my', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  },

  // Lấy danh sách slots đã được đặt
  getBookedSlots: async (carId, date) => {
    return fetchAPI(`/bookings/slots?carId=${carId}&date=${date}`)
  },

  // Admin: Lấy tất cả bookings
  getAllBookings: async () => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI('/bookings/all', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  },

  // Admin: Cập nhật trạng thái booking
  updateBookingStatus: async (bookingId, status) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI(`/bookings/${bookingId}/status`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    })
  },
}

// Rating API
export const ratingAPI = {
  // Submit rating
  submitRating: async (carId, rating) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI('/ratings', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ carId, rating }),
    })
  },

  // Lấy rating của user hiện tại cho một xe
  getMyRating: async (carId) => {
    const token = getToken()
    if (!token) throw new Error('Chưa đăng nhập')
    
    return fetchAPI(`/ratings/car/${carId}/my`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  },

  // Lấy thống kê rating của một xe
  getCarRatingStats: async (carId) => {
    return fetchAPI(`/ratings/car/${carId}/stats`)
  },

  // Lấy danh sách ratings của một xe
  getCarRatings: async (carId) => {
    return fetchAPI(`/ratings/car/${carId}`)
  },
}

export default { carAPI, authAPI, bookingAPI, ratingAPI }

