import { useParams } from "react-router-dom";
import "../styles/ElementPage.css";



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
    { name: 'Song Ngư', element: 'water', date: '19/2 - 20/3', img: 'songngu.jpg', class: 'pisces' },
  ];

  const elementInfo = {
    fire: {
      name: "Lửa 🔥",
      description: "Nhiệt huyết, mạnh mẽ và đầy cảm hứng",
      className: "fire-bg"
    },
    earth: {
      name: "Đất 🌱",
      description: "Ổn định, thực tế và đáng tin cậy",
      className: "earth-bg"
    },
    air: {
      name: "Khí 🌬️",
      description: "Thông minh, linh hoạt và sáng tạo",
      className: "air-bg"
    },
    water: {
      name: "Nước 🌊",
      description: "Nhạy cảm, trực giác và sâu sắc",
      className: "water-bg"
    }
  };
  
  const ElementPage = () => {
    const { element } = useParams();
  
    const filtered = zodiacSigns.filter(
      (sign) => sign.element === element
    );
  
    const currentElement = elementInfo[element];
  
    return (
      <div className={`element-page ${currentElement?.className}`}>
        <div className="element-container">
          <h1 className="element-title">
            Nguyên tố {currentElement?.name}
          </h1>
  
          <p className="element-description">
            {currentElement?.description}
          </p>
  
          <div className="element-grid">
            {filtered.map((sign, index) => (
              <div key={index} className="element-card">
                <div className="element-card-name">
                  {sign.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default ElementPage;
