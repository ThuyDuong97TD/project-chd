import { Link } from 'react-router-dom';
import '../../styles/Footer.css';



const Footer = () => {
  return (
    <footer className="footer">
      
      {/* Top subscribe */}
      <div className="footer-top">
        <div className="subscribe-left">
          <span>Đăng ký nhận bài viết mới</span>
          <input type="email" placeholder="Nhập email của bạn" />
          <button>ĐĂNG KÝ</button>
        </div>

        <div className="subscribe-right">
          <span>Kết nối với chúng tôi</span>
          <div className="social-circle">f</div>
        </div>
      </div>

      <div className="footer-divider" />

      {/* Main content */}
      <div className="footer-content">

        {/* Column 1 */}
        <div className="footer-col">
          <h3>LIÊN HỆ ADMIN CUNG CỰ XỰ</h3>
          <p>
          Thấu hiểu bản thân qua ngôn ngữ của những vì sao.
          </p>

          <div className="footer-info">
            <p>📍 352 Cao Thắng, Phường Lê Zăn Đạt, Quận Cam, HCM.</p>
            <p>📞 0909000006</p>
            <p>✉️ cungcuxu9797@gmail.com</p>
          </div>

          <h4>TẤM LÒNG CỦA BẠN</h4>
          <img
            src="/img/vnpay.png"
            alt="vnpay"
            className="payment-logo"
          />
        </div>

        {/* Column 2 */}
        {/* <div className="footer-col">
          <h3>Báo Chí</h3>
          <ul>
            <li>tienphong.vn</li>
            <li>znews.vn</li>
            <li>cafef.vn</li>
            <li>toquoc.vn</li>
          </ul>

          <h4>Phương thức vận chuyển</h4>
          <img
            src="/img/vietnam-post.png"
            alt="shipping"
            className="shipping-logo"
          />
        </div> */}

        {/* Column 3 */}
        <div className="footer-col">
          <h3>Chính sách</h3>
          <ul>
            <li>Chính Sách Bảo Mật</li>
            <li>Điều Khoản Dịch Vụ</li>
            <li>Câu Hỏi Thường Gặp</li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
