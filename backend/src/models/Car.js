import { DataTypes } from 'sequelize'
import { getSequelize } from '../config/db.mysql.js'

const sequelize = getSequelize()

const Car = sequelize.define(
  'Car',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    price: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    images: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: '[]',
      get() {
        const value = this.getDataValue('images')
        if (!value) return []
        try {
          return Array.isArray(value) ? value : JSON.parse(value)
        } catch {
          return []
        }
      },
      set(value) {
        this.setDataValue('images', Array.isArray(value) ? JSON.stringify(value) : (value || '[]'))
      },
    },
    modelPath: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    sketchfabUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    videoUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    specifications: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: '{}',
      get() {
        const value = this.getDataValue('specifications')
        if (!value) return {}
        try {
          return typeof value === 'string' ? JSON.parse(value) : value
        } catch {
          return {}
        }
      },
      set(value) {
        this.setDataValue('specifications', typeof value === 'object' ? JSON.stringify(value) : (value || '{}'))
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'cars',
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  }
)

export default Car
