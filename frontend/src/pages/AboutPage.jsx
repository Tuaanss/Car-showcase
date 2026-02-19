import './AboutPage.css'

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>Về chúng tôi</h1>
        <p>Đội ngũ đam mê xe hơi và công nghệ</p>
      </div>

      <div className="about-container">
        {/* Section 1: Giới thiệu với ảnh */}
        <section className="about-section about-section-with-image">
          <div className="about-image-wrapper">
            <img 
              src="https://robbreport.com/wp-content/uploads/2019/12/ssc-tuatara.jpg?w=800" 
              alt="Showroom xe hơi"
              className="about-section-image"
            />
          </div>
          <div className="about-content-wrapper">
            <h2>Giới thiệu</h2>
            <p>
              WEBXE là nền tảng showcase xe hơi hàng đầu, kết hợp giữa đam mê về ô tô và 
              công nghệ 3D tiên tiến. Chúng tôi mang đến trải nghiệm khám phá xe hơi 
              hoàn toàn mới với mô hình 3D tương tác, cho phép bạn xem từng chi tiết 
              một cách chân thực nhất.
            </p>
            <p>
              Được thành lập với mục tiêu cách mạng hóa cách mọi người khám phá và mua xe hơi,
              WEBXE đã không ngừng phát triển và cải thiện để mang đến trải nghiệm tốt nhất
              cho khách hàng. Chúng tôi tin rằng mỗi chiếc xe đều có câu chuyện riêng và 
              công nghệ của chúng tôi giúp kể lại những câu chuyện đó một cách sống động nhất.
            </p>
            <p>
              Với đội ngũ chuyên nghiệp và đầy nhiệt huyết, chúng tôi cam kết mang đến 
              những dịch vụ chất lượng cao và trải nghiệm khách hàng tuyệt vời nhất.
            </p>
          </div>
        </section>

        {/* Section 2: Sứ mệnh */}
        <section className="about-section about-section-reverse">
          <div className="about-content-wrapper">
            <h2>Sứ mệnh</h2>
            <p>
              Sứ mệnh của chúng tôi là cách mạng hóa cách mọi người khám phá và tương tác 
              với xe hơi thông qua công nghệ 3D. Chúng tôi tin rằng mỗi chiếc xe đều có 
              câu chuyện riêng và công nghệ của chúng tôi giúp kể lại những câu chuyện đó 
              một cách sống động nhất.
            </p>
            <p>
              Chúng tôi không chỉ đơn thuần là một website bán xe, mà là một nền tảng 
              công nghệ tiên tiến giúp kết nối người dùng với những chiếc xe hơi mơ ước 
              của họ. Bằng cách sử dụng công nghệ 3D và trải nghiệm tương tác, chúng tôi 
              mang đến cảm giác như bạn đang đứng trực tiếp trước chiếc xe thực tế.
            </p>
            <p>
              Mục tiêu của chúng tôi là trở thành địa chỉ tin cậy hàng đầu cho những ai 
              đang tìm kiếm thông tin về xe hơi, với dữ liệu chính xác, hình ảnh chất lượng 
              cao và công nghệ hiện đại nhất.
            </p>
          </div>
          <div className="about-image-wrapper">
            <img 
              src="https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/news/2025/08_15_fewoff/cover_d.jpg" 
              alt="Công nghệ 3D"
              className="about-section-image"
            />
          </div>
        </section>

        {/* Section 3: Giá trị cốt lõi */}
        <section className="about-section about-section-with-image">
          <div className="about-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
              alt="Đội ngũ chuyên nghiệp"
              className="about-section-image"
            />
          </div>
          <div className="about-content-wrapper">
            <h2>Giá trị cốt lõi</h2>
            <p>
              Chúng tôi xây dựng WEBXE dựa trên những giá trị cốt lõi không thể thay đổi:
            </p>
            <ul className="about-values-list">
              <li>
                <strong>Chất lượng:</strong> Cam kết mang đến thông tin chính xác và 
                dịch vụ chất lượng cao nhất cho khách hàng.
              </li>
              <li>
                <strong>Đổi mới:</strong> Không ngừng cải tiến và áp dụng những công nghệ 
                mới nhất để nâng cao trải nghiệm người dùng.
              </li>
              <li>
                <strong>Đam mê:</strong> Làm việc với tình yêu và đam mê về xe hơi, 
                mang đến sự nhiệt huyết trong mọi sản phẩm và dịch vụ.
              </li>
              <li>
                <strong>Tin cậy:</strong> Xây dựng niềm tin với khách hàng thông qua 
                sự minh bạch, trung thực và chuyên nghiệp.
              </li>
              <li>
                <strong>Khách hàng là trung tâm:</strong> Mọi quyết định đều được đưa ra 
                với mục tiêu mang đến giá trị tốt nhất cho khách hàng.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 4: Công nghệ */}
        <section className="about-section">
          <h2>Công nghệ</h2>
          <p>
            WEBXE sử dụng những công nghệ tiên tiến nhất để mang đến trải nghiệm tuyệt vời 
            cho người dùng. Chúng tôi không ngừng nghiên cứu và phát triển để cải thiện 
            chất lượng dịch vụ.
          </p>
          <div className="tech-grid">
            <div className="tech-item">
              <h3>3D Rendering</h3>
              <p>
                Công nghệ render 3D real-time với chất lượng cao, cho phép người dùng 
                khám phá từng chi tiết của xe hơi một cách chân thực nhất. Sử dụng WebGL 
                và Three.js để đảm bảo hiệu suất tối ưu trên mọi thiết bị.
              </p>
            </div>
            <div className="tech-item">
              <h3>Interactive Models</h3>
              <p>
                Mô hình tương tác với khả năng xoay, zoom, và khám phá 360 độ. Người dùng 
                có thể tương tác trực tiếp với mô hình 3D, tạo cảm giác như đang ở showroom 
                thực tế. Hỗ trợ đa nền tảng trên desktop, tablet và mobile.
              </p>
            </div>
            <div className="tech-item">
              <h3>Modern Web</h3>
              <p>
                Ứng dụng web hiện đại được xây dựng với React và các công nghệ frontend 
                tiên tiến. Giao diện responsive, tốc độ tải nhanh và trải nghiệm mượt mà 
                trên mọi thiết bị. Hỗ trợ PWA để sử dụng như một ứng dụng native.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Lịch sử phát triển */}
        <section className="about-section about-section-timeline">
          <h2>Lịch sử phát triển</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2020</div>
              <div className="timeline-content">
                <h3>Khởi đầu</h3>
                <p>
                  WEBXE được thành lập với mục tiêu cách mạng hóa cách mọi người khám phá xe hơi.
                  Đội ngũ nhỏ nhưng đầy nhiệt huyết bắt đầu hành trình của mình.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2021</div>
              <div className="timeline-content">
                <h3>Ra mắt phiên bản đầu tiên</h3>
                <p>
                  Ra mắt website với công nghệ 3D cơ bản, thu hút hàng nghìn người dùng 
                  trong tháng đầu tiên. Nhận được phản hồi tích cực từ cộng đồng.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2022</div>
              <div className="timeline-content">
                <h3>Mở rộng và phát triển</h3>
                <p>
                  Mở rộng đội ngũ, cải thiện công nghệ 3D và thêm nhiều tính năng mới.
                  Hợp tác với các đại lý xe hơi hàng đầu để mở rộng danh mục sản phẩm.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2023</div>
              <div className="timeline-content">
                <h3>Đột phá công nghệ</h3>
                <p>
                  Ra mắt công nghệ 3D tương tác mới với chất lượng cao hơn và tốc độ 
                  xử lý nhanh hơn. Đạt mốc 100,000 người dùng thường xuyên.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2024</div>
              <div className="timeline-content">
                <h3>Tiếp tục phát triển</h3>
                <p>
                  Không ngừng cải tiến và phát triển, WEBXE hướng tới tương lai với 
                  nhiều dự án thú vị. Cam kết mang đến trải nghiệm tốt nhất cho khách hàng.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Liên hệ */}
        <section className="about-section">
          <h2>Liên hệ với chúng tôi</h2>
          <p>
            Chúng tôi luôn sẵn sàng lắng nghe ý kiến, câu hỏi và đề xuất của bạn. 
            Hãy liên hệ với chúng tôi qua bất kỳ kênh nào dưới đây.
          </p>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Email:</strong> info@webxe.com
            </div>
            <div className="contact-item">
              <strong>Điện thoại:</strong> 0123 456 789
            </div>
            <div className="contact-item">
              <strong>Địa chỉ:</strong> 123 Đường ABC, Quận XYZ, Hà Nội, Việt Nam
            </div>
            <div className="contact-item">
              <strong>Giờ làm việc:</strong> Thứ 2 - Thứ 6: 8:00 - 18:00, Thứ 7: 8:00 - 12:00
            </div>
          </div>

          <div className="map-wrapper">
            <div className="map-title">Bản đồ vị trí</div>
            <div className="map-container">
              <iframe
                title="WEBXE Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.856427586266!2d105.78000031540283!3d21.0381327928114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab5c5dfb1fdf%3A0x123456789abcdef!2sHanoi!5e0!3m2!1svi!2svi!4v1700000000000!5m2!1svi!2svi"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AboutPage
