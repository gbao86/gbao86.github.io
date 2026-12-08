/* ==========================================================================
   PORTFOLIO DATA — Đồng bộ trực tiếp từ các repo trên github.com/gbao86
   Cập nhật danh sách kỹ năng, chứng chỉ, dự án tại đây.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  proficiencyTiers: [
    {
      title: 'Daily Driver',
      icon: 'fas fa-bolt',
      items: 'Flutter · Dart · Python · Git · Firebase'
    },
    {
      title: 'Used in Projects',
      icon: 'fas fa-layer-group',
      items: 'Next.js · FastAPI · TensorFlow · MongoDB · Docker · Kotlin'
    },
    {
      title: 'Currently Deepening',
      icon: 'fas fa-compass',
      items: 'Supabase · GCP · Upstash Redis · Cloudflare Workers'
    }
  ],

  skills: [
    {
      icon: 'fas fa-laptop-code',
      title: 'Frontend & Mobile',
      desc: 'Xây dựng ứng dụng đa nền tảng Flutter, Android Native (Kotlin/Compose), Web hiện đại với Next.js/React và Chrome Extension.',
      tags: [
        { label: 'Flutter', highlight: true },
        { label: 'Next.js', highlight: true },
        { label: 'React 19', highlight: true },
        { label: 'Jetpack Compose', highlight: true },
        { label: 'Tailwind CSS' },
        { label: 'Vite' },
        { label: 'Provider / GetX / BLoC' },
        { label: 'Hilt & Room DB' },
        { label: 'WorkManager & Glance' },
        { label: 'Chrome Extension (MV3)' },
        { label: 'Recharts / Chart.js' }
      ]
    },
    {
      icon: 'fas fa-server',
      title: 'Backend, Database & Cloud',
      desc: 'Thiết kế REST API bất đồng bộ, hệ thống xác thực phân quyền RBAC, real-time streaming và triển khai hạ tầng đa nền tảng cloud.',
      tags: [
        { label: 'FastAPI', highlight: true },
        { label: 'Firebase & Functions', highlight: true },
        { label: 'Supabase', highlight: true },
        { label: 'MongoDB Atlas', highlight: true },
        { label: 'Flask' },
        { label: 'Node.js' },
        { label: 'MySQL' },
        { label: 'PostgreSQL / PLpgSQL' },
        { label: 'Upstash Redis' },
        { label: 'JWT Auth & RBAC' },
        { label: 'Server-Sent Events (SSE)' },
        { label: 'Cloudflare Pages / Workers' },
        { label: 'GCP' }
      ]
    },
    {
      icon: 'fas fa-brain',
      title: 'AI, Machine Learning & Big Data',
      desc: 'Huấn luyện mô hình Deep Learning, triển khai Edge AI on-device (TFLite, ML Kit), tích hợp LLM API và xây dựng pipeline Big Data / GIS.',
      tags: [
        { label: 'TensorFlow / Keras (CNN)', highlight: true },
        { label: 'TensorFlow Lite (GPU)', highlight: true },
        { label: 'Gemini API', highlight: true },
        { label: 'Apache Spark (PySpark)', highlight: true },
        { label: 'Google ML Kit (OCR & Seg)' },
        { label: 'GroqCloud (LLaMA 3.3)' },
        { label: 'SparkML' },
        { label: 'Scikit-learn' },
        { label: 'Librosa' },
        { label: 'GeoPandas / GIS' },
        { label: 'Streamlit' },
        { label: 'Web Scraping' }
      ]
    },
    {
      icon: 'fas fa-tools',
      title: 'Ngôn ngữ & Công cụ',
      desc: 'Các ngôn ngữ lập trình cốt lõi được sử dụng xuyên suốt các dự án cùng quy trình CI/CD, kiểm thử và đóng gói chuyên nghiệp.',
      tags: [
        { label: 'Dart', highlight: true },
        { label: 'Python', highlight: true },
        { label: 'TypeScript', highlight: true },
        { label: 'JavaScript', highlight: true },
        { label: 'Kotlin', highlight: true },
        { label: 'Java' },
        { label: 'C#' },
        { label: 'C / C++' },
        { label: 'SQL' },
        { label: 'HTML5 / CSS3' },
        { label: 'Git / GitHub Actions' },
        { label: 'Docker' },
        { label: 'Gradle (Kotlin DSL)' },
        { label: 'Jest / ESLint' },
        { label: 'Jupyter Notebook' },
        { label: 'Figma / Postman' },
        { label: 'Arduino' },
        { label: 'Vercel / Render' }
      ]
    }
  ],

  certifications: [
    {
      name: 'Software Engineer',
      level: 'Role',
      levelClass: 'role',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/8b9ab6c75518'
    },
    {
      name: 'Frontend Developer (React)',
      level: 'Role',
      levelClass: 'role',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/1ce9bf99058f'
    },
    {
      name: 'SQL',
      level: 'Advanced',
      levelClass: 'advanced',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/fc81610f3e8c'
    },
    {
      name: 'Problem Solving',
      level: 'Intermediate',
      levelClass: 'intermediate',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/e3cb19c182cc'
    },
    {
      name: 'REST API',
      level: 'Intermediate',
      levelClass: 'intermediate',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/77271beebf89'
    },
    {
      name: 'Java',
      level: 'Basic',
      levelClass: 'basic',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/6b16570db7c7'
    },
    {
      name: 'Python',
      level: 'Basic',
      levelClass: 'basic',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/8cfb9fe0851b'
    },
    {
      name: 'C#',
      level: 'Basic',
      levelClass: 'basic',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/467364d6bf0a'
    }
  ],

  projectCategories: [
    { id: 'all', label: 'Tất cả' },
    { id: 'mobile', label: 'Mobile & Android' },
    { id: 'web', label: 'Web & Extension' },
    { id: 'ai', label: 'AI & Big Data' }
  ],

  projects: [
    {
      id: 'chims',
      number: '01 · Nổi bật',
      category: 'web',
      categoryLabel: 'Full-Stack Web',
      featured: true,
      title: 'CHIMS — Computer Hardware Inventory System',
      version: 'Live',
      image: 'project_chims1.png',
      alt: 'CHIMS - Computer Hardware Inventory & Management System',
      tags: ['Next.js 15', 'FastAPI', 'MongoDB Atlas', 'LLaMA 3.3 (Groq)', 'Recharts'],
      desc: 'Hệ thống ERP quản lý kho phần cứng máy tính với <strong>analytics thời gian thực</strong>, theo dõi serial-unit (17+ module), bán/mua hàng, RMA, bảo hành, kiểm tra tương thích linh kiện và <strong>đánh giá cấu hình PC bằng AI</strong> (GroqCloud LLaMA 3.3 70B). Hỗ trợ JWT RBAC và tài khoản demo read-only.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/chims', icon: 'fab fa-github', type: 'primary' },
        { label: 'Live Demo', url: 'https://chims-ten.vercel.app/', icon: 'fas fa-external-link-alt', type: 'secondary' },
        { label: 'API Docs', url: 'https://chims-backend.onrender.com/docs', icon: 'fas fa-book', type: 'secondary' }
      ]
    },
    {
      id: 'ecosort',
      number: '02',
      category: 'mobile',
      categoryLabel: 'Flutter & Edge AI',
      title: 'EcoSort by Bao — AI Waste Classification',
      version: 'v0.5.91',
      image: 'project_ecosort1.png',
      alt: 'EcoSort by Bao - AI waste classification app',
      tags: ['Flutter', 'TFLite GPU', 'Gemini REST', 'ML Kit', 'Supabase', 'Cloudflare Pages'],
      desc: 'Ứng dụng phân loại rác 3 tầng công nghệ: <strong>TFLite GPU Delegate (&lt;15ms)</strong> offline, <strong>Gemini Cloud Fallback</strong> tự động chuyển model khi 503 từ Supabase, và <strong>ML Kit Segmentation</strong> vẽ viền Neon. Tích hợp bản đồ tái chế, Eco Game Quiz (+XP, CO₂) cùng <strong>Web Admin Portal</strong> riêng trên Cloudflare Pages.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/AI_Garbage_Classification_Application', icon: 'fab fa-github', type: 'primary' },
        { label: 'Admin Portal', url: 'https://ecosort-by-bao-admin.pages.dev/', icon: 'fas fa-external-link-alt', type: 'secondary' },
        { label: 'Tải APK', url: 'https://github.com/gbao86/AI_Garbage_Classification_Application/releases/latest', icon: 'fab fa-android', type: 'secondary' }
      ]
    },
    {
      id: 'devtools-hub',
      number: '03 · Mới',
      category: 'web',
      categoryLabel: 'Web Utility',
      title: 'DevTools-Hub — 52 Developer Tools in One Tab',
      version: '52 Tools',
      image: null,
      generatedIcon: 'fas fa-terminal',
      generatedCaption: 'Ctrl + K · 52 Offline Dev Tools · Zero Dependencies',
      alt: 'DevTools-Hub - 52 Client-side Developer Tools',
      tags: ['Vanilla JS', 'HTML5', 'CSS3', '100% Offline', 'Command Palette'],
      desc: 'Bộ công cụ lập trình viên gồm <strong>52 tiện ích chia 8 nhóm</strong> (JSON Tree/Path, JWT, AES-256-GCM/HMAC, Base64 Studio, SQL/CSV Studio, QR, Regex...) chạy <strong>100% client-side, không server, không phụ thuộc thư viện</strong>. Hỗ trợ <code>Ctrl+K</code> fuzzy-search tức thì.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/DevTools-Hub', icon: 'fab fa-github', type: 'primary' },
        { label: 'Live Demo', url: 'https://dev-tools-hub-tan.vercel.app', icon: 'fas fa-external-link-alt', type: 'secondary' }
      ]
    },
    {
      id: 'sub-lazy',
      number: '04',
      category: 'mobile',
      categoryLabel: 'Android Native',
      title: 'Sub Lazy — Subscription Tracker',
      version: 'v0.0.12',
      image: 'project_sublazy.png',
      alt: 'Sub Lazy Subscription Tracker Android App',
      tags: ['Kotlin', 'Jetpack Compose', 'Clean Arch + Hilt', 'Room DB', 'ML Kit OCR', 'Glance Widget'],
      desc: 'Ứng dụng Android quản lý gói đăng ký theo <strong>Clean Architecture + MVVM</strong>. Tích hợp <strong>quét hóa đơn OCR offline (Google ML Kit)</strong>, bắt thông báo ngân hàng, dự báo dòng tiền 6 tháng bằng Canvas, chia tiền tự động qua <strong>VietQR</strong>, đồng bộ Google Drive, nhắc hạn WorkManager và Home Screen Widget.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/sub_lazy', icon: 'fab fa-github', type: 'primary' },
        { label: 'Tải APK', url: 'https://github.com/gbao86/sub_lazy/releases/latest', icon: 'fab fa-android', type: 'secondary' }
      ]
    },
    {
      id: 'book-search',
      number: '05',
      category: 'mobile',
      categoryLabel: 'Flutter & Firebase',
      title: 'Tìm Kiếm Sách — Book Search & Reader',
      version: 'v0.4.0',
      image: 'project_booksearch.png',
      alt: 'Tìm Kiếm Sách - Book Search & Management Flutter App',
      tags: ['Flutter', 'Dart', 'Firebase', 'Web Scraping', 'GitHub Actions'],
      desc: 'Ứng dụng tìm & đọc sách Hybrid kết hợp <strong>Google Books API</strong> và bộ cào dữ liệu trực tiếp bằng Dart. Bản v0.4.0 thiết kế lại theo phong cách <strong>Warm Paper (Material 3)</strong>, In-app Reader chặn quảng cáo thông minh bằng <code>MutationObserver</code>, Admin Dashboard với <code>fl_chart</code> và CI/CD tự động build APK.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/tim_kiem_sach', icon: 'fab fa-github', type: 'primary' },
        { label: 'Video Demo', url: 'https://youtu.be/iMgwpAT4PKs', icon: 'fab fa-youtube', type: 'secondary' },
        { label: 'Tải APK', url: 'https://github.com/gbao86/tim_kiem_sach/releases/latest', icon: 'fab fa-android', type: 'secondary' }
      ]
    },
    {
      id: 'memdom',
      number: '06',
      category: 'web',
      categoryLabel: 'Chrome Extension',
      title: 'MemDOM Master OS',
      version: 'MV3',
      image: 'project_memdom.png',
      alt: 'MemDOM Master OS Chrome Extension',
      tags: ['React 19', 'TypeScript', 'Vite', 'Chrome Extension V3', 'Gzip Stream'],
      desc: 'Chrome Extension tối ưu bộ nhớ trình duyệt qua telemetry HUD thời gian thực. Hỗ trợ <strong>nén HTML DOM bằng CompressionStream (Gzip)</strong>, chủ động dọn rác heap V8, bản đồ phân mảnh bộ nhớ 10×10 và chế độ <strong>Background Auto-Pilot</strong> tự ngủ đông tab ngốn RAM qua Chrome Alarms API.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/mem-dom-master', icon: 'fab fa-github', type: 'primary' }
      ]
    },
    {
      id: 'fraud-radar',
      number: '07',
      category: 'ai',
      categoryLabel: 'Big Data & Streaming',
      title: 'AI Fraud Radar',
      version: 'Big Data',
      image: 'project_fraud_radar.png',
      alt: 'AI Fraud Radar Big Data real-time dashboard',
      tags: ['Apache Spark', 'SparkML (GBT)', 'Upstash Redis', 'Next.js', 'SSE', 'Chart.js'],
      desc: 'Pipeline phát hiện gian lận tài chính thời gian thực: huấn luyện mô hình GBT phân tán trên <strong>6.3M+ bản ghi PaySim đạt 99.40% Accuracy, AUC 0.9959</strong>, xử lý luồng qua PySpark Structured Streaming, đồng bộ cảnh báo qua Upstash Redis và trực quan hóa real-time trên Next.js bằng SSE.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/ai-fraud-radar', icon: 'fab fa-github', type: 'primary' }
      ]
    },
    {
      id: 'cnn-music',
      number: '08',
      category: 'ai',
      categoryLabel: 'Deep Learning',
      title: 'CNN Music Genre Classifier',
      version: '2-Stage CNN',
      image: 'project_music_genre.png',
      alt: 'CNN Music Genre Classifier spectrogram',
      tags: ['TensorFlow / Keras', 'Flask', 'Librosa', 'Scikit-learn'],
      desc: 'Mô hình <strong>CNN 2 giai đoạn (Warm-up + Fine-tuning)</strong> phân loại 8 thể loại âm nhạc đạt <strong>79% Accuracy, ROC AUC 0.97</strong>. Trích xuất 60 đặc trưng âm thanh bằng Librosa, chuẩn hóa MinMaxScaler, phục vụ qua Flask API kèm biểu đồ Mel-Spectrogram & Confusion Matrix.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/cnn-music-genre-classifier', icon: 'fab fa-github', type: 'primary' },
        { label: 'Video Demo', url: 'https://youtu.be/uYD2JqV0xZI', icon: 'fab fa-youtube', type: 'secondary' }
      ]
    },
    {
      id: 'urban-eco',
      number: '09',
      category: 'ai',
      categoryLabel: 'GIS & Environmental',
      title: 'UrbanEcoTool Vietnam',
      version: 'GIS',
      image: 'project_urbaneco.png',
      alt: 'UrbanEcoTool Vietnam GIS map',
      tags: ['Streamlit', 'Python', 'GeoPandas', 'OpenStreetMap', 'MySQL', 'TCVN'],
      desc: 'Ứng dụng web phân tích dữ liệu không gian địa lý đề xuất vị trí và loại cây xanh đô thị theo <strong>chuẩn TCVN Việt Nam</strong>. Tích hợp bản đồ vùng phủ xanh OpenStreetMap, lưu lịch sử phân tích với MySQL và giao diện song ngữ Việt–Anh.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/UrbanEcoTool_VietNam', icon: 'fab fa-github', type: 'primary' },
        { label: 'Video Demo', url: 'https://youtu.be/WnkIT6scPsE', icon: 'fab fa-youtube', type: 'secondary' }
      ]
    },
    {
      id: 'ahp-dss',
      number: '10',
      category: 'web',
      categoryLabel: 'Decision Support',
      title: 'AHP Transport Decision Support (TP.HCM)',
      version: 'Flask',
      image: null,
      generatedIcon: 'fas fa-scale-balanced',
      generatedCaption: 'AHP Matrix · 5 Criteria · Excel & PDF Reports',
      alt: 'AHP Decision Support System for HCMC Transport',
      tags: ['Python', 'Flask', 'MySQL', 'NumPy / Pandas', 'ReportLab / OpenPyXL'],
      desc: 'Hệ hỗ trợ ra quyết định chọn phương tiện di chuyển nội thành TP.HCM theo phương pháp <strong>AHP (Analytic Hierarchy Process)</strong> với 5 tiêu chí, tự động kiểm tra chỉ số nhất quán (CR), nhập liệu Excel/CSV và xuất báo cáo kèm biểu đồ PDF/Excel.',
      links: [
        { label: 'Mã nguồn', url: 'https://github.com/gbao86/ahp_HHTRQ-CPTDCTNTTPHCM', icon: 'fab fa-github', type: 'primary' },
        { label: 'Video Demo', url: 'https://youtu.be/6dWmc72aTGc', icon: 'fab fa-youtube', type: 'secondary' }
      ]
    }
  ]
};
