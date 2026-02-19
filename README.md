# WebXe - Showcase Xe Hơi

Dự án web showcase xe hơi với chức năng xem mô hình 3D tương tác, quản lý xe và đặt lịch tư vấn/test drive.

## Cấu trúc dự án

```
WebXe/
├── backend/      # Backend API (Node.js + Express + MySQL)
│   ├── src/
│   │   ├── config/      # Cấu hình database
│   │   ├── controllers/ # Controllers xử lý logic
│   │   ├── middlewares/ # Middleware xác thực
│   │   ├── models/      # Database models (Sequelize)
│   │   ├── routes/      # API routes
│   │   ├── app.js       # Express app
│   │   └── server.js    # Server entry point
│   └── package.json
│
└── frontend/    # Frontend (React + Vite + Three.js)
    ├── src/
    │   ├── components/  # React components
    │   ├── pages/       # Các trang
    │   ├── services/    # API services
    │   └── main.jsx     # Entry point
    └── package.json
```

## Yêu cầu hệ thống

- Node.js >= 16.x
- MySQL >= 8.0
- npm hoặc yarn

## Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd WebXe
```

### 2. Cài đặt Backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend/`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=carweb_db
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

Tạo database:

```bash
# Import file SQL
mysql -u root -p < ../carweb_db.sql
```

### 3. Cài đặt Frontend

```bash
cd ../frontend
npm install
```

## Chạy ứng dụng

### Chạy Backend

```bash
cd backend
npm run dev
# hoặc
npm start
```

Backend sẽ chạy tại `http://localhost:5000`

### Chạy Frontend

```bash
cd frontend
npm run dev
# hoặc
npm start
```

Frontend sẽ chạy tại `http://localhost:5173` (hoặc port khác nếu 5173 đã được sử dụng)

## Tính năng

### Frontend
- 🏠 Trang chủ với mô hình 3D quay tự động
- 🚗 Xem danh sách các loại xe
- 🔍 Tìm kiếm và lọc xe
- 📱 Trang xe mới nhất
- 📄 Trang chi tiết xe với mô hình 3D tương tác
- ⚖️ So sánh xe
- 👤 Quản lý tài khoản
- 🔐 Đăng nhập/Đăng ký
- 📅 Đặt lịch tư vấn/test drive

### Backend
- 🔐 Xác thực người dùng (JWT)
- 👨‍💼 Quản lý admin
- 🚗 CRUD xe hơi
- 📅 Quản lý đặt lịch
- 🔒 Middleware bảo mật
- 📊 API RESTful

## Công nghệ sử dụng

### Backend
- Node.js + Express
- MySQL + Sequelize ORM
- JWT Authentication
- bcrypt (mã hóa password)

### Frontend
- React 18
- Vite
- React Router DOM
- Three.js + React Three Fiber
- CSS3

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại
- `PUT /api/auth/profile` - Cập nhật profile

### Cars
- `GET /api/cars` - Lấy danh sách xe
- `GET /api/cars/:id` - Lấy thông tin xe
- `POST /api/cars` - Tạo xe mới (Admin)
- `PUT /api/cars/:id` - Cập nhật xe (Admin)
- `DELETE /api/cars/:id` - Xóa xe (Admin)

### Bookings
- `POST /api/bookings` - Tạo đặt lịch
- `GET /api/bookings/my` - Lấy đặt lịch của user
- `GET /api/bookings/slots` - Lấy các slot đã đặt
- `GET /api/bookings/all` - Lấy tất cả đặt lịch (Admin)
- `PUT /api/bookings/:id/status` - Cập nhật trạng thái (Admin)

## Scripts

### Backend
- `npm run dev` - Chạy development server với nodemon
- `npm start` - Chạy production server

### Frontend
- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run preview` - Preview production build

## Cấu trúc Database

- **users** - Thông tin người dùng
- **cars** - Thông tin xe hơi
- **bookings** - Đặt lịch tư vấn/test drive

Xem chi tiết trong file `carweb_db.sql`

## License

ISC

