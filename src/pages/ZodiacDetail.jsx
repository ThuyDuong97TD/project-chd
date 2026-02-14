// ============================================
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import '../styles/ZodiacDetail.css';

const ZodiacDetail = () => {
  const { name } = useParams();

  const zodiacData = {
    'Bạch Dương': {
      icon: '♈',
      class: 'aries',
      date: '21/3 - 19/4',
      description: 'Bạch Dương là cung hoàng đạo đầu tiên, tượng trưng cho sự khởi đầu mới, năng lượng và sự nhiệt huyết.',
      personality: 'Người Bạch Dương thường rất năng động, dũng cảm và không ngại thử thách. Họ có tinh thần lãnh đạo tự nhiên và luôn sẵn sàng đi đầu trong mọi việc.',
      strengths: 'Dũng cảm, quyết đoán, tự tin, nhiệt tình, lạc quan, trung thực, có động lực cao.',
      weaknesses: 'Thiếu kiên nhẫn, nóng tính, hơi ích kỷ, bốc đồng, hung hăng.',
      love: 'Trong tình yêu, Bạch Dương thể hiện sự đam mê mãnh liệt và trực tiếp. Họ thích chinh phục và không ngại thể hiện tình cảm.',
    },
    'Kim Ngưu': {
      icon: '♉',
      class: 'taurus',
      date: '20/4 - 20/5',
      description: 'Kim Ngưu là biểu tượng của sự ổn định, kiên định và tình yêu với vật chất.',
      personality: 'Người Kim Ngưu đáng tin cậy, kiên nhẫn và thực tế. Họ yêu thích sự thoải mái và có khiếu thẩm mỹ tốt.',
      strengths: 'Đáng tin cậy, kiên nhẫn, thực tế, trách nhiệm, ổn định, trung thành.',
      weaknesses: 'Bảo thủ, chiếm hữu, không linh hoạt, cứng đầu, vật chất.',
      love: 'Kim Ngưu là người tình lãng mạn và trung thành. Họ tìm kiếm mối quan hệ lâu dài và ổn định.',
    },
    'Song Tử': {
      icon: '♊',
      class: 'gemini',
      date: '21/5 - 20/6',
      description: 'Song Tử là biểu tượng của giao tiếp, tò mò và sự linh hoạt.',
      personality: 'Người Song Tử thông minh, hóm hỉnh và dễ thích nghi. Họ yêu thích học hỏi và giao tiếp.',
      strengths: 'Linh hoạt, thông minh, hòa đồng, dễ thích nghi, hóm hỉnh, tò mò.',
      weaknesses: 'Bồn chồn, thiếu nhất quán, thay đổi tâm trạng, nông cạn, lo lắng.',
      love: 'Song Tử cần sự kích thích trí tuệ trong tình yêu. Họ thích những cuộc trò chuyện sâu sắc và đối tác thú vị.',
    },
    'Cự Giải': {
      icon: '♋',
      class: 'cancer',
      date: '21/6 - 22/7',
      description: 'Cự Giải là biểu tượng của gia đình, cảm xúc và sự nuôi dưỡng.',
      personality: 'Người Cự Giải nhạy cảm, trực giác và giàu lòng thương cảm. Họ coi trọng gia đình và tình cảm.',
      strengths: 'Trung thành, đồng cảm, trực giác, bảo vệ, tâm lý, nuôi dưỡng.',
      weaknesses: 'Quá nhạy cảm, cảm tính, bi quan, nghi ngờ, bảo thủ.',
      love: 'Cự Giải tìm kiếm sự an toàn cảm xúc và cam kết lâu dài. Họ là người tình chăm sóc và trung thành.',
    },
    'Sư Tử': {
      icon: '♌',
      class: 'leo',
      date: '23/7 - 22/8',
      description: 'Sư Tử là biểu tượng của sự tự tin, sáng tạo và lãnh đạo.',
      personality: 'Người Sư Tử tự tin, hào phóng và có sức hút tự nhiên. Họ thích là trung tâm của sự chú ý.',
      strengths: 'Tự tin, sáng tạo, hào phóng, trung thành, hài hước, lãnh đạo.',
      weaknesses: 'Kiêu ngạo, cứng đầu, ích kỷ, lười biếng, bốc đồng.',
      love: 'Sư Tử yêu đầy đam mê và lãng mạn. Họ thích được chiều chuộng và ngưỡng mộ.',
    },
    'Xử Nữ': {
      icon: '♍',
      class: 'virgo',
      date: '23/8 - 22/9',
      description: 'Xử Nữ là biểu tượng của sự hoàn hảo, phân tích và phục vụ.',
      personality: 'Người Xử Nữ tỉ mỉ, thực tế và có năng lực phân tích cao. Họ luôn tìm kiếm sự hoàn hảo.',
      strengths: 'Trung thành, phân tích, tử tế, chăm chỉ, thực tế, đáng tin cậy.',
      weaknesses: 'Lo lắng, hay chỉ trích, khắc nghiệt với bản thân, cầu toàn.',
      love: 'Xử Nữ thể hiện tình yêu qua hành động chăm sóc thực tế. Họ cần thời gian để mở lòng.',
    },
    'Thiên Bình': {
      icon: '♎',
      class: 'libra',
      date: '23/9 - 22/10',
      description: 'Thiên Bình là biểu tượng của sự cân bằng, hài hòa và công bằng.',
      personality: 'Người Thiên Bình hòa nhã, ngoại giao và yêu thích vẻ đẹp. Họ tìm kiếm sự cân bằng trong mọi việc.',
      strengths: 'Hợp tác, ngoại giao, công bằng, hòa nhã, hòa bình, duyên dáng.',
      weaknesses: 'Do dự, tránh đối đầu, ảo tưởng, tự thương hại, hay oán giận.',
      love: 'Thiên Bình là người tình lãng mạn và coi trọng hòa hợp. Họ cần đối tác cân bằng về trí tuệ.',
    },
    'Hổ Cáp': {
      icon: '♏',
      class: 'scorpio',
      date: '23/10 - 21/11',
      description: 'Hổ Cáp là biểu tượng của sự sâu sắc, đam mê và chuyển hóa.',
      personality: 'Người Hổ Cáp mạnh mẽ, đam mê và bí ẩn. Họ có khả năng cảm nhận sâu sắc.',
      strengths: 'Dũng cảm, đam mê, trung thành, bạn tốt, quyết đoán, tháo vát.',
      weaknesses: 'Ghen tuông, bí mật, bạo lực, không tin tưởng, thao túng.',
      love: 'Hổ Cáp yêu sâu đậm và toàn tâm toàn ý. Họ cần sự trung thành tuyệt đối từ đối tác.',
    },
    'Nhân Mã': {
      icon: '♐',
      class: 'sagittarius',
      date: '22/11 - 21/12',
      description: 'Nhân Mã là biểu tượng của sự tự do, phiêu lưu và tri thức.',
      personality: 'Người Nhân Mã lạc quan, tự do và yêu thích khám phá. Họ có triết lý sống rộng mở.',
      strengths: 'Hào phóng, lý tưởng, khiếu hài hước, trung thực, lạc quan.',
      weaknesses: 'Thiếu kiên nhẫn, nói không suy nghĩ, thiếu tế nhị, không kiên định.',
      love: 'Nhân Mã cần tự do trong tình yêu và tìm kiếm đối tác có chung đam mê phiêu lưu.',
    },
    'Ma Kết': {
      icon: '♑',
      class: 'capricorn',
      date: '22/12 - 19/1',
      description: 'Ma Kết là biểu tượng của trách nhiệm, kỷ luật và thành công.',
      personality: 'Người Ma Kết nghiêm túc, có trách nhiệm và tham vọng. Họ luôn hướng tới mục tiêu.',
      strengths: 'Có trách nhiệm, kỷ luật, tự chủ, quản lý tốt, chăm chỉ.',
      weaknesses: 'Khó gần, bi quan, bảo thủ, không tha thứ, dễ buồn.',
      love: 'Ma Kết nghiêm túc trong tình yêu và cam kết. Họ thể hiện yêu thương qua hành động.',
    },


    'Bảo Bình': {
        icon: '♒',
        class: 'aquarius',
        date: '20/1 - 18/2',
        description: 'Bảo Bình là biểu tượng của sự độc lập, sáng tạo và nhân đạo.',
        personality: 'Người Bảo Bình độc đáo, tiến bộ và yêu thích tự do. Họ có tư duy sáng tạo và quan tâm đến xã hội.',
        strengths: 'Tiến bộ, độc lập, nhân đạo, độc đáo, trí tuệ, sáng tạo.',
        weaknesses: 'Khó đoán, xa cách, lý tưởng hóa, cố chấp, thiếu cảm xúc.',
        love: 'Bảo Bình cần tự do và kết nối trí tuệ. Họ thích đối tác tôn trọng không gian cá nhân.',
      },
      'Song Ngư': {
        icon: '♓',
        class: 'pisces',
        date: '19/2 - 20/3',
        description: 'Song Ngư là biểu tượng của sự mơ mộng, trực giác và lòng thương.',
        personality: 'Người Song Ngư nhạy cảm, giàu trí tưởng tượng và đồng cảm. Họ có khả năng nghệ thuật cao.',
        strengths: 'Đồng cảm, nghệ thuật, trực giác, dịu dàng, khôn ngoan, nhạc.',
        weaknesses: 'Sợ hãi, quá tin tưởng, buồn bã, chạy trốn, nạn nhân, mơ mộng.',
        love: 'Song Ngư yêu lãng mạn và toàn tâm. Họ tìm kiếm kết nối tâm linh sâu sắc.',
      },
    };
  
    const zodiac = zodiacData[name];
  
    if (!zodiac) {
      return <div>Không tìm thấy cung hoàng đạo</div>;
    }
  
    return (
      <div className="zodiac-detail-page">
        <div className="detail-container">
          <Link to="/" className="back-button">
            <ArrowLeft size={18} />
            Quay lại
          </Link>
          
          <div className="detail-header">
            <div className={`detail-zodiac-circle ${zodiac.class}`}>
              <span className="detail-zodiac-icon">{zodiac.icon}</span>
            </div>
            <h1 className="detail-zodiac-name">{name}</h1>
            <p className="detail-zodiac-date">{zodiac.date}</p>
          </div>
  
          <div className="detail-content">
            <div className="detail-section">
              <h3>Tổng quan</h3>
              <p>{zodiac.description}</p>
            </div>
  
            <div className="detail-section">
              <h3>Tính cách</h3>
              <p>{zodiac.personality}</p>
            </div>
  
            <div className="detail-section">
              <h3>Điểm mạnh</h3>
              <p>{zodiac.strengths}</p>
            </div>
  
            <div className="detail-section">
              <h3>Điểm yếu</h3>
              <p>{zodiac.weaknesses}</p>
            </div>
  
            <div className="detail-section">
              <h3>Tình yêu & Mối quan hệ</h3>
              <p>{zodiac.love}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default ZodiacDetail;