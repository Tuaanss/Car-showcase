import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">WEBXE</h3>
            <p className="footer-description">
              Nền tảng showcase xe hơi hàng đầu với công nghệ 3D tiên tiến
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Liên kết nhanh</h4>
            <ul className="footer-links">
              <li><Link to="/cars">Các loại xe</Link></li>
              <li><Link to="/new-cars">Xe mới</Link></li>
              <li><Link to="/about">Về chúng tôi</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Liên hệ</h4>
            <ul className="footer-links">
              <li>Email: info@webxe.com</li>
              <li>Điện thoại: 0123 456 789</li>
              <li>Địa chỉ: Hà Nội, Việt Nam</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 WEBXE. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
