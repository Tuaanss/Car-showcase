# Thư mục Models 3D

Đặt các file mô hình 3D của bạn vào thư mục này.

## Định dạng hỗ trợ

- **.glb** (khuyến nghị) - Định dạng binary của glTF, nhẹ và tải nhanh
- **.gltf** - Định dạng text của glTF

## Cách sử dụng

1. Đặt file model của bạn vào thư mục này (ví dụ: `car.glb`, `my-car.glb`)

2. Cập nhật đường dẫn trong `HomePage.jsx`:
```jsx
<Car3DViewer 
  modelPath="/models/car.glb"  // Thay đổi tên file ở đây
  autoRotate={true} 
  rotationSpeed={0.3}
  enableControls={true}
/>
```

3. Nếu model quá lớn hoặc quá nhỏ, điều chỉnh `scale`:
```jsx
<Car3DViewer 
  modelPath="/models/car.glb"
  scale={0.5}  // Giảm kích thước 50%
  // hoặc
  scale={2}    // Tăng kích thước gấp đôi
/>
```

4. Nếu model không ở vị trí đúng, điều chỉnh `position`:
```jsx
<Car3DViewer 
  modelPath="/models/car.glb"
  position={[0, -1, 0]}  // Di chuyển xuống 1 đơn vị
/>
```

## Nguồn mô hình 3D miễn phí

- [Sketchfab](https://sketchfab.com) - Nhiều mô hình xe miễn phí
- [Poly Haven](https://polyhaven.com/models) - Mô hình 3D chất lượng cao
- [TurboSquid](https://www.turbosquid.com) - Có cả miễn phí và trả phí

## Lưu ý

- File `.glb` thường nhẹ hơn và tải nhanh hơn `.gltf`
- Đảm bảo file model không quá lớn (khuyến nghị < 10MB)
- Model nên được tối ưu hóa để hiển thị tốt trên web
