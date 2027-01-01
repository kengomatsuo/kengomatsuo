/* Read before the page is laid out, so its first frame is in the visitor's language. */
const STRINGS = {
  ja: {
    "nav-personal": "個人",
    "nav-work": "仕事",
    "nav-school": "学校",
    "nav-research": "研究",
    "nav-certifications": "資格",
    "nav-contact": "連絡",
    "hero-alias": "松尾賢吾",
    "hero-sub": "アプリやツール、読む価値のあるものを作るデベロッパー兼研究者。",
    "hero-btn-email": "メール",
    "section-personal": "個人",
    "section-client-work": "クライアント案件",
    "section-school": "学校",
    "section-research": "研究",
    "section-certifications": "資格",
    "tag-cloud": "クラウド",
    "tag-language": "語学",
    "aca-cloud-engineer-desc":
      "Alibaba Cloudのアソシエイト級認定。2025年5月にスコア72で合格、2027年5月まで有効。",
    "aws-compute-desc":
      "AWS Educateのトレーニングバッジ。コンピューティングサービスの基礎コースを修了。",
    "aws-cloud101-desc":
      "AWS Educateのトレーニングバッジ。クラウドコンピューティングの入門コースを修了。",
    "ielts-desc":
      "アカデミック・モジュールでオーバーオールバンドスコア8.0（CEFR C1）。リスニング8.0、リーディング8.5、ライティング6.5、スピーキング8.0。",
    "card-link-credly": "Credlyで確認 →",
    "tag-web": "ウェブ",
    "tag-mobile": "モバイル",
    "tag-game": "ゲーム",
    "tag-logistics-pwa": "物流PWA",
    "tag-desktop": "デスクトップ",
    "tag-pos": "POSプラットフォーム",
    "card-title-cutling": "カットリング",
    "cutling-desc":
      "iPhone・iPad・Mac向けのクリップボード管理アプリ。保存したテキストや画像は、iPhone・iPadでは対応する入力欄でCutlingキーボードから、Macではメニューバーから使える。",
    "card-link-website": "ウェブサイト →",
    "card-link-app-store": "App Store →",
    "what-desc":
      "画面のストリーミング映像にテキストの翻訳をリアルタイムで重ね合わせるiOSアプリ。完全オフライン対応。",
    "badge-in-progress": "制作中",
    "badge-pilot": "パイロット版",
    "badge-coming-soon": "近日公開",
    "img-coming-soon": "近日公開",
    "itinerary-id-desc": "インドネシア旅行者向けに作られた旅程プランナー。",
    "saf-desc":
      "講義スライドやPDFから、要約とAnkiのフラッシュカードを作るローカルAIツール。ネット接続もAPIキーも要らない。",
    "stya-desc":
      "カフェやレストラン向けのホワイトラベルPOS。スマートフォンからタブレット、据え置き端末まで、同じ一つのアプリで動く。",
    "card-link-visit": "サイトへ →",
    "courier-desc":
      "宅配会社の業務アプリ。荷物の追跡、配送状況の管理、売上ダッシュボードを備える。",
    "card-link-visit-site": "サイトへ →",
    "events-desc":
      "社内イベントの閲覧、参加登録、参加予定の確認ができる社員向けアプリ。",
    "card-link-learn-more": "詳細を見る →",
    "recycling-desc":
      "リサイクル工場の紙の業務を電子化するアプリ。原料の受け入れから出荷までを扱う。",
    "itinerary-gen-desc":
      "お客様向けの旅程を作成・共有・書き出しできる社内向けWebアプリ。",
    "warehouse-ops-desc":
      "自転車パーツのネット販売店向けの倉庫アプリ。配送ラベルがそのままピッキングリストになり、在庫の増減はすべて記録される。",
    "mahjong-booking-desc":
      "麻雀店の予約サイト。卓を1時間単位で押さえられる。",
    "erp-desc":
      "中国語教室向けの基幹システム。申込、時間割、支払い、出欠、成績表までを一つで管理する。",
    "parts-desc":
      "バイク用品・整備店向けの管理システム。在庫、売上、仕入れ、税務レポートを扱う。",
    "emergency-desc":
      "日本の防災担当者が地図上で災害対応を調整するためのダッシュボードのプロトタイプ。",
    "leaderboard-desc":
      "麻雀クラブの成績表。スタッフが対局のあとに入力し、誰でも閲覧できる。",
    "undirect-desc":
      "有効にしたサイトで、意図しないリダイレクトやポップアップを防ぐ Safari 機能拡張。記録された移動先も確認できる。",
    "learn-desc":
      "動画レッスンとクイズを備えた子ども向け学習サイト。ストリークと報酬で継続を促進。",
    "card-link-play": "プレイ →",
    "last-minute-desc":
      "学生が授業に参加し、P2Pビデオ通話ができるオンライン学習プラットフォーム。",
    "let-me-rest-desc": "ピクセルアートのブラウザミニゲーム。モバイル版もあり。",
    "sporocarp-desc":
      "食べられるキノコと毒キノコを判別する画像分類器。Hugging Faceにライブデモあり。",
    "card-link-live-demo": "ライブデモ →",
    "research-link": "IEEE Xploreで読む →",
  },
  ko: {
    "nav-personal": "개인",
    "nav-work": "업무",
    "nav-school": "학교",
    "nav-research": "연구",
    "nav-certifications": "자격",
    "nav-contact": "연락",
    "hero-alias": "마쓰오 겐고",
    "hero-sub": "앱, 툴, 읽을 가치가 있는 것들을 만드는 개발자 겸 연구자.",
    "hero-btn-email": "이메일",
    "section-personal": "개인",
    "section-client-work": "클라이언트 작업",
    "section-school": "학교",
    "section-research": "연구",
    "section-certifications": "자격",
    "tag-cloud": "클라우드",
    "tag-language": "어학",
    "aca-cloud-engineer-desc":
      "Alibaba Cloud 어소시에이트 등급 인증. 2025년 5월에 72점으로 합격했으며 2027년 5월까지 유효합니다.",
    "aws-compute-desc":
      "AWS Educate 트레이닝 배지. 컴퓨팅 서비스 기초 과정을 수료했습니다.",
    "aws-cloud101-desc":
      "AWS Educate 트레이닝 배지. 클라우드 컴퓨팅 입문 과정을 수료했습니다.",
    "ielts-desc":
      "아카데믹 모듈에서 오버올 밴드 스코어 8.0 (CEFR C1). 리스닝 8.0, 리딩 8.5, 라이팅 6.5, 스피킹 8.0.",
    "card-link-credly": "Credly에서 확인 →",
    "tag-web": "웹",
    "tag-mobile": "모바일",
    "tag-game": "게임",
    "tag-logistics-pwa": "물류 PWA",
    "tag-desktop": "데스크톱",
    "tag-pos": "POS 플랫폼",
    "card-title-cutling": "컷링",
    "cutling-desc":
      "iPhone, iPad, Mac용 클립보드 관리 앱. 저장한 텍스트와 이미지를 iPhone과 iPad의 지원되는 입력란에서는 Cutling 키보드로, Mac에서는 메뉴 막대에서 다시 쓸 수 있다.",
    "card-link-website": "웹사이트 →",
    "card-link-app-store": "App Store →",
    "what-desc":
      "화면 스트리밍 영상에 텍스트 번역을 실시간으로 덮어씌우는 iOS 앱. 완전 오프라인 지원.",
    "badge-in-progress": "제작 중",
    "badge-pilot": "파일럿",
    "badge-coming-soon": "출시 예정",
    "img-coming-soon": "출시 예정",
    "itinerary-id-desc": "인도네시아 여행자를 위한 여행 일정 플래너.",
    "saf-desc":
      "강의 슬라이드와 PDF로 요약과 Anki 플래시카드를 만드는 로컬 AI 도구. 인터넷도 API 키도 필요 없다.",
    "stya-desc":
      "카페와 레스토랑을 위한 화이트라벨 POS. 휴대폰과 태블릿, 카운터 단말까지 앱 하나로 쓴다.",
    "card-link-visit": "사이트 방문 →",
    "courier-desc":
      "택배 회사를 위한 운영 앱. 배송 추적, 배송 상태 관리, 매출 대시보드를 갖췄다.",
    "card-link-visit-site": "사이트 방문 →",
    "events-desc":
      "회사 행사를 둘러보고 신청하고, 참여할 행사를 확인하는 직원용 앱.",
    "card-link-learn-more": "자세히 보기 →",
    "recycling-desc":
      "재활용 공장의 종이 업무를 디지털로 옮긴 앱. 원료 입고부터 출하까지 다룬다.",
    "itinerary-gen-desc":
      "고객에게 줄 여행 일정을 만들고 공유하고 내보내는 사내용 웹 앱.",
    "warehouse-ops-desc":
      "온라인 자전거 부품 판매점을 위한 창고 앱. 배송 라벨이 곧 피킹 목록이 되고, 모든 재고 변동이 기록된다.",
    "mahjong-booking-desc":
      "마작 클럽 예약 사이트. 테이블을 한 시간 단위로 잡을 수 있다.",
    "erp-desc":
      "중국어 학원을 위한 ERP. 등록, 시간표, 결제, 출결, 성적표까지 한곳에서 관리한다.",
    "parts-desc":
      "오토바이 부품·정비 매장을 위한 관리 시스템. 재고, 판매, 매입, 세무 보고서를 다룬다.",
    "emergency-desc":
      "일본 방재 담당자가 지도 위에서 재난 대응을 조율하는 대시보드 프로토타입.",
    "leaderboard-desc":
      "마작 클럽의 순위표. 스태프가 대국이 끝날 때마다 입력하고 누구나 볼 수 있다.",
    "undirect-desc":
      "켜 둔 사이트에서 원치 않는 리디렉션과 팝업을 차단하는 데 도움을 주는 Safari 확장 프로그램. 기록된 이동 대상도 확인할 수 있다.",
    "learn-desc":
      "동영상 강의와 퀴즈를 갖춘 어린이용 학습 사이트. 스트릭과 보상으로 지속을 유도.",
    "card-link-play": "플레이 →",
    "last-minute-desc":
      "학생들이 수업에 참여하고 P2P 화상통화를 할 수 있는 온라인 학습 플랫폼.",
    "let-me-rest-desc": "픽셀 아트 브라우저 미니게임. 모바일 버전도 있음.",
    "sporocarp-desc":
      "식용 버섯과 독버섯을 구별하는 이미지 분류기. Hugging Face에 라이브 데모 있음.",
    "card-link-live-demo": "라이브 데모 →",
    "research-link": "IEEE Xplore에서 읽기 →",
  },
  id: {
    "nav-personal": "Pribadi",
    "nav-work": "Pekerjaan",
    "nav-school": "Akademik",
    "nav-research": "Riset",
    "nav-certifications": "Sertifikasi",
    "nav-contact": "Kontak",
    "hero-alias": "Matsuo Kengo",
    "hero-sub":
      "Developer & peneliti yang membangun aplikasi, alat, dan hal-hal yang layak dibaca.",
    "hero-btn-email": "Email",
    "section-personal": "Pribadi",
    "section-client-work": "Pekerjaan Klien",
    "section-school": "Akademik",
    "section-research": "Riset",
    "section-certifications": "Sertifikasi",
    "tag-cloud": "Cloud",
    "tag-language": "Bahasa",
    "aca-cloud-engineer-desc":
      "Sertifikasi Alibaba Cloud tingkat associate. Lulus Mei 2025 dengan skor 72, berlaku hingga Mei 2027.",
    "aws-compute-desc":
      "Badge pelatihan AWS Educate untuk penyelesaian kursus dasar layanan komputasi.",
    "aws-cloud101-desc":
      "Badge pelatihan AWS Educate untuk penyelesaian kursus pengantar komputasi awan.",
    "ielts-desc":
      "Overall Band Score 8.0 (CEFR C1) pada modul Academic. Listening 8.0, Reading 8.5, Writing 6.5, Speaking 8.0.",
    "card-link-credly": "Verifikasi di Credly →",
    "tag-web": "Web",
    "tag-mobile": "Mobile",
    "tag-game": "Game",
    "tag-logistics-pwa": "PWA Logistik",
    "tag-desktop": "Desktop",
    "tag-pos": "Platform Kasir",
    "card-title-cutling": "Cutling",
    "cutling-desc":
      "Manajer clipboard untuk iPhone, iPad, dan Mac. Gunakan kembali teks dan gambar tersimpan lewat keyboard Cutling di kolom yang mendukungnya, atau lewat bar menu di Mac.",
    "card-link-website": "Situs web →",
    "card-link-app-store": "App Store →",
    "what-desc":
      "Aplikasi iOS yang melakukan streaming layar dan menampilkan terjemahan di atas teks asli secara real-time, sepenuhnya offline.",
    "badge-in-progress": "Sedang Dikerjakan",
    "badge-pilot": "Pilot",
    "badge-coming-soon": "Segera Hadir",
    "img-coming-soon": "Segera Hadir",
    "itinerary-id-desc":
      "Perencana itinerari perjalanan yang dibuat untuk wisatawan Indonesia.",
    "saf-desc":
      "Alat AI lokal yang mengubah slide kuliah dan PDF menjadi ringkasan dan kartu Anki, tanpa internet atau API key.",
    "stya-desc":
      "Aplikasi kasir white-label untuk kafe dan restoran. Satu aplikasi yang sama di ponsel, tablet, dan meja kasir.",
    "card-link-visit": "Kunjungi →",
    "courier-desc":
      "Aplikasi operasional untuk perusahaan kurir: pelacakan paket, status pengiriman, dan dasbor keuangan.",
    "card-link-visit-site": "Kunjungi situs →",
    "events-desc":
      "Aplikasi internal bagi karyawan untuk melihat acara perusahaan, mendaftar, dan memantau acara yang diikuti.",
    "card-link-learn-more": "Pelajari lebih →",
    "recycling-desc":
      "Operasional pabrik daur ulang yang dipindahkan dari kertas ke digital, dari penerimaan bahan sampai pengiriman.",
    "itinerary-gen-desc":
      "Aplikasi web internal untuk menyusun, membagikan, dan mengekspor itinerari perjalanan pelanggan.",
    "warehouse-ops-desc":
      "Aplikasi gudang untuk penjual sparepart sepeda online. Label pengiriman langsung jadi daftar pengambilan, dan setiap perubahan stok tercatat.",
    "mahjong-booking-desc":
      "Situs pemesanan untuk tempat mahjong, dengan meja yang bisa dipesan per jam.",
    "erp-desc":
      "ERP untuk sekolah kursus Mandarin: pendaftaran, jadwal, pembayaran, absensi, sampai rapor.",
    "parts-desc":
      "Stok, penjualan, pembelian, dan laporan pajak untuk toko sparepart dan bengkel motor.",
    "emergency-desc":
      "Prototipe dasbor bagi petugas darurat Jepang untuk mengoordinasikan penanganan bencana di atas peta.",
    "leaderboard-desc":
      "Klasemen klub mahjong yang diisi staf setelah tiap permainan dan bisa dibaca siapa saja.",
    "undirect-desc":
      "Ekstensi Safari yang membantu memblokir pengalihan dan pop-up yang tidak diinginkan di situs tempat Anda mengaktifkannya. Lihat situs tujuan yang tercatat.",
    "learn-desc":
      "Situs belajar anak-anak dengan pelajaran video dan kuis, dilengkapi streak dan hadiah untuk mendorong kembali.",
    "card-link-play": "Mainkan →",
    "last-minute-desc":
      "Platform kursus online tempat siswa dapat mengikuti kelas dan melakukan video call peer-to-peer.",
    "let-me-rest-desc": "Minigame browser pixel art, tersedia juga untuk mobile.",
    "sporocarp-desc":
      "Pengklasifikasi gambar yang membedakan jamur yang dapat dimakan dari yang beracun, dengan demo langsung di Hugging Face.",
    "card-link-live-demo": "Demo langsung →",
    "research-link": "Baca di IEEE Xplore →",
  },
};
