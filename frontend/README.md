# WebXe - Showcase Xe Hơi với Mô hình 3D

Ứng dụng web showcase xe hơi với chức năng xem mô hình 3D tương tác, được xây dựng bằng React, Three.js và Vite.

## Tính năng

- 🚗 **Trang chủ** với hero section và mô hình 3D quay tự động
- 🔍 **Tìm kiếm** xe theo tên và danh mục
- 📱 **Các loại xe** - Xem danh sách tất cả các mẫu xe với mô hình 3D
- 🆕 **Xe mới** - Khám phá những mẫu xe mới nhất
- ℹ️ **Về chúng tôi** - Thông tin về dự án
- 🎨 **Giao diện hiện đại** - Thiết kế đẹp mắt với tông màu đỏ sẫm, đen và trắng

## Công nghệ sử dụng

- **React 18** - UI framework
- **React Router** - Điều hướng
- **Three.js** - Render 3D
- **React Three Fiber** - React renderer cho Three.js
- **@react-three/drei** - Helpers và components cho R3F
- **Vite** - Build tool

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy development server:
```bash
npm start
# hoặc
npm run dev
```

3. Mở trình duyệt tại `http://localhost:3000`

## Cấu trúc dự án

```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Car3DViewer.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── CarsPage.jsx
│   │   ├── NewCarsPage.jsx
│   │   └── AboutPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── vite.svg
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

## Thêm mô hình 3D

Để thêm mô hình 3D thật, bạn có thể:

1. Tải file `.glb` hoặc `.gltf` vào thư mục `public/models/`
2. Truyền đường dẫn vào component `Car3DViewer`:
```jsx
<Car3DViewer modelPath="/models/car.glb" />
```

## Build cho production

```bash
npm run build
```

File build sẽ được tạo trong thư mục `dist/`.

## Preview production build

```bash
npm run preview
```

## Ghi chú

- Hiện tại ứng dụng sử dụng hình hộp demo để minh họa mô hình 3D
- Để sử dụng mô hình 3D thật, bạn cần có file `.glb` hoặc `.gltf`
- Có thể tải mô hình 3D miễn phí từ [Sketchfab](https://sketchfab.com) hoặc các nguồn khác

## License

MIT
