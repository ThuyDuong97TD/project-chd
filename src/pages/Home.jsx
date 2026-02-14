import { Link } from 'react-router-dom';
import '../styles/Home.css';
import { useState, useEffect } from "react";
import Footer from '../components/layout/Footer';


const Home = () => {
// DANH SÁCH CUNG HOÀNG ĐẠO //
  const zodiacSigns = [
    { name: 'Bạch Dương', element: 'fire', date: '21/3 - 19/4', img: 'bachduong.jpg', class: 'aries' },
    { name: 'Kim Ngưu', element: 'earth', date: '20/4 - 20/5', img: 'kimnguu.jpg', class: 'taurus' },
    { name: 'Song Tử', element: 'air', date: '21/5 - 20/6', img: 'songtu.jpg', class: 'gemini' },
    { name: 'Cự Giải', element: 'water', date: '21/6 - 22/7', img: 'cugiai.jpg', class: 'cancer' },
    { name: 'Sư Tử', element: 'fire', date: '23/7 - 22/8', img: 'sutu.jpg', class: 'leo' },
    { name: 'Xử Nữ', element: 'earth', date: '23/8 - 22/9', img: 'xunu.jpg', class: 'virgo' },
    { name: 'Thiên Bình', element: 'air', date: '23/9 - 22/10', img: 'thienbinh.jpg', class: 'libra' },
    { name: 'Bọ Cạp', element: 'water', date: '23/10 - 21/11', img: 'bocap.jpg', class: 'scorpio' },
    { name: 'Nhân Mã', element: 'fire', date: '22/11 - 21/12', img: 'nhanma.jpg', class: 'sagittarius' },
    { name: 'Ma Kết', element: 'earth', date: '22/12 - 19/1', img: 'maket.jpg', class: 'capricorn' },
    { name: 'Bảo Bình', element: 'air', date: '20/1 - 18/2', img: 'baobinh.jpg', class: 'aquarius' },
    { name: 'Song Ngư', element: 'water', date: '19/2 - 20/3', img: 'songngu.jpg', class: 'pisces' }
  ];

  // CAROUSEL //
  const slides = [
    { img: "/img/background1.jpg" },
    { img: "/img/background2.jpeg" },
    { img: "/img/background3.jpg" },
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
  
    return () => clearInterval(interval);
  }, []);

      
  
  return (
    <div className="home">
      <div className="container">
        <h1 className="home-title">Chọn cung hoàng đạo</h1>
        
        <div className="zodiac-selection">
          <div className="zodiac-grid">
            {zodiacSigns.map((sign, index) => (
              <Link key={index} to={`/zodiac/${sign.name}`} className="zodiac-item">
                <div className={`zodiac-circle ${sign.class}`}>
                  {/* THAY ĐỔI Ở ĐÂY: Dùng thẻ img để hiển thị hình ảnh từ thư mục public/img/ */}
                  {sign.img ? (
                    <img 
                      src={`/img/${sign.img}`} 
                      alt={sign.name} 
                      className="zodiac-img-icon" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <span className="zodiac-icon">{sign.icon}</span>
                  )}
                </div>
                <div className="zodiac-name">{sign.name}</div>
                <div className="zodiac-date">{sign.date}</div>
              </Link>
            ))}
          </div>
        </div>

        
         {/* ... CAROUSEL ... */}  
         <div className="carousel">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${current * 100}%)`,
              transition: "transform 2s ease-in-out",
            }}
          >
            {slides.map((slide, index) => (
              <div className="carousel-slide" key={index}>
                <img src={slide.img} alt="" />
                <div className="carousel-overlay">
                  <h2>Khám phá vũ trụ</h2>
                  <p>Bí mật 12 cung hoàng đạo đang chờ bạn</p>
                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <button
            className="carousel-btn prev"
            onClick={() =>
              setCurrent(current === 0 ? slides.length - 1 : current - 1)
            }
          >
            &#10094;
          </button>

          <button
            className="carousel-btn next"
            onClick={() =>
              setCurrent((current + 1) % slides.length)
            }
          >
            &#10095;
          </button>

          {/* Dots */}
          <div className="carousel-dots">
            {slides.map((_, index) => (
              <span
                key={index}
                className={`dot ${current === index ? "active" : ""}`}
                onClick={() => setCurrent(index)}
              ></span>
            ))}
          </div>
        </div>



        {/* ... giữ nguyên phần elements-section bên dưới ... */}
        <div className="elements-section">
        <h2 className="elements-title animated-title">
          <span>Bạn thuộc nguyên tố nào?</span>
        </h2>

           <div className="elements-grid">
              <Link to="/element/fire" className="element-card">
                <div className="element-icon fire">🔥</div>
                <h3 style={{ color: "red" }}>Lửa</h3>
              </Link>

              <Link to="/element/earth" className="element-card">
                <div className="element-icon earth">🌍</div>
                <h3 style={{ color: "brown" }}>Đất</h3>
              </Link>

              <Link to="/element/air" className="element-card">
                <div className="element-icon air">🌬️</div>
                <h3 style={{ color: "grey" }}>Khí</h3>
              </Link>

              <Link to="/element/water" className="element-card">
                <div className="element-icon water">🌊</div>
                <h3 style={{ color: "blue" }}>Nước</h3>
              </Link>
           </div>
        </div>
      </div>

      <Footer />

    </div>
  );
};

export default Home;