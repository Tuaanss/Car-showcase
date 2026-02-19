// Setup associations để tránh circular dependencies
import Car from './Car.js'
import User from './User.js'
import Rating from './Rating.js'

// Car associations
Car.hasMany(Rating, { foreignKey: 'carId', as: 'ratings' })

// User associations
User.hasMany(Rating, { foreignKey: 'userId', as: 'ratings' })

// Rating associations
Rating.belongsTo(User, { foreignKey: 'userId', as: 'user' })
Rating.belongsTo(Car, { foreignKey: 'carId', as: 'car' })

export { Car, User, Rating }

