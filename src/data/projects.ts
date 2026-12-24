import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    slug: 'capnong',
    name: 'CapNong — Produce Rescue Platform',
    tagline: {
      en: 'Multi-role agricultural marketplace with regional hub dispatch, AI moderation, and visual product search.',
      vi: 'Nền tảng kết nối giải cứu nông sản đa vai trò với điều phối trạm vùng, kiểm duyệt ảnh AI và tìm kiếm bằng hình ảnh.',
    },
    shortDescription: {
      en: 'A capstone marketplace connecting farmers, buyers, shippers, and regional hub/campaign admins across web and mobile.',
      vi: 'Hệ thống thương mại đa vai trò kết nối nhà vườn, người mua, shipper và quản trị trạm/chiến dịch trên cả web và mobile.',
    },
    categoryLabel: {
      en: 'Business Web App & Custom Full-stack',
      vi: 'Ứng dụng Quản lý & Full-stack',
    },
    serviceCategories: ['business-apps', 'custom-fullstack'],
    roleLabel: {
      en: 'Backend, Web FE & Mobile Developer (Capstone Team)',
      vi: 'Lập trình viên Backend, Web FE & Mobile (Nhóm Capstone SEP490)',
    },
    ownershipType: 'team',
    period: '02/2026 – 12/2026',
    screenshot: '/screenshots/capnong-live.png',
    secondaryScreenshot: '/screenshots/capnong-marketplace.png',
    screenshotCaption: {
      en: 'Live CapNong web storefront & daily produce rescue marketplace captured at capnong.com (hero + visual search + daily rescue catalog).',
      vi: 'Ảnh chụp giao diện thực tế đang vận hành tại capnong.com (trang chủ, tìm kiếm bằng ảnh và danh mục giải cứu hôm nay).',
    },
    mainFeatures: [
      {
        en: 'Regional Hub & Campaign Sub-Admin isolation via allow-list HandlerInterceptor + DB status check',
        vi: 'Cô lập quyền Admin Hub và Admin Chiến dịch qua allow-list HandlerInterceptor + kiểm tra trạng thái DB tức thì',
      },
      {
        en: 'Visual produce search with Google Cloud Vision + vector cosine similarity + in-memory rate limiter',
        vi: 'Tìm kiếm nông sản bằng ảnh (Google Cloud Vision + cosine similarity + rate limiter Sliding Window Log)',
      },
      {
        en: 'AI image moderation (Gemini / Vision) with Cloudinary rollback on rejected uploads',
        vi: 'Kiểm duyệt ảnh tự động khi đăng bán kèm rollback Cloudinary nếu ảnh vi phạm',
      },
      {
        en: 'Shop, Admin, and Mobile portals with real-time STOMP chat and Docker/Cloudflare deployment',
        vi: 'Cổng quản trị Shop/Admin, chat STOMP real-time trên Mobile và triển khai Docker + Cloudflare DNS/SSL',
      },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3.5',
      'Spring Security',
      'JPA / Hibernate',
      'MySQL 8.0 / SQL Server',
      'React 19',
      'TypeScript',
      'React Native (Expo)',
      'Google Cloud Vision',
      'Gemini AI',
      'Docker & Caddy',
      'Cloudflare',
    ],
    githubRepos: [
      { label: { en: 'Backend (APRP-BE)', vi: 'Backend (APRP-BE)' }, url: 'https://github.com/SEP490-APRP/APRP-BE' },
      { label: { en: 'Web FE (APRP-FE)', vi: 'Web FE (APRP-FE)' }, url: 'https://github.com/SEP490-APRP/APRP-FE' },
      { label: { en: 'Mobile (APRP-Mobile)', vi: 'Mobile (APRP-Mobile)' }, url: 'https://github.com/SEP490-APRP/APRP-Mobile' },
    ],
    liveDemoUrl: 'https://capnong.com/',
    liveDemoStatusNote: {
      en: 'Public web storefront & marketplace is live at capnong.com; role-protected Admin, Hub Dispatch, and Shipper portals are verifiable via the linked repositories.',
      vi: 'Giao diện cửa hàng & chợ nông sản đang chạy public tại capnong.com; các phân hệ Admin tổng, Điều phối Hub và Shipper yêu cầu tài khoản phân quyền.',
    },
    caseStudy: {
      businessProblem: {
        en: 'Perishable farm produce often goes unsold due to fragmented logistics between rural farms and urban buyers. Managing harvest batches, regional collection hubs, and urgent delivery priorities requires strict operational control.',
        vi: 'Nông sản dễ hư hỏng thường bị ùn ứ do thiếu kết nối vận chuyển giữa nhà vườn và người mua. Việc điều phối theo lô thu hoạch, trạm trung chuyển vùng và đơn hàng khẩn cấp đòi hỏi kiểm soát vận hành chặt chẽ.',
      },
      targetUsers: {
        en: 'Buyers purchasing rescue produce/combos, Farmers/Shops listing harvests, Shippers fulfilling hub trips, and System/Hub/Campaign Admins overseeing operations.',
        vi: 'Người mua hàng, Nhà vườn/Shop đăng bán nông sản, Shipper vận chuyển, và đội ngũ Admin tổng / Admin Hub / Admin Chiến dịch.',
      },
      solutionOverview: {
        en: 'A multi-role marketplace spanning a Java Spring Boot backend, a React TypeScript web portal, and an Expo React Native mobile app, supporting regular catalogs, rescue campaigns, mystery boxes, and hub-based dispatch.',
        vi: 'Nền tảng thương mại đa vai trò gồm Backend Java Spring Boot, Web React TypeScript và ứng dụng di động Expo React Native, hỗ trợ sản phẩm lẻ, combo chiến dịch, mystery box và điều phối giao nhận theo Hub.',
      },
      implementedFunctionality: [
        {
          en: 'Hub-scoped & Campaign-scoped Sub-Admin authorization enforced by AdminHubScopeInterceptor and AdminScopeService',
          vi: 'Phân quyền Admin Hub và Admin Chiến dịch theo danh sách endpoint cho phép (AdminHubScopeInterceptor + AdminScopeService)',
        },
        {
          en: 'Cart concurrency control using PESSIMISTIC_WRITE locks on User and Cart rows',
          vi: 'Khóa đồng thời giỏ hàng bằng LockModeType.PESSIMISTIC_WRITE trên User và Cart',
        },
        {
          en: 'Image search via Google Cloud Vision labels + cosine similarity + agricultural produce synonym mapping',
          vi: 'Tìm kiếm sản phẩm bằng hình ảnh qua Google Cloud Vision + vector cosine similarity + từ đồng nghĩa nông sản',
        },
        {
          en: 'AI product image moderation (Google Vision + Gemini) with automatic Cloudinary cleanup on failure',
          vi: 'Kiểm duyệt ảnh sản phẩm tự động trước khi tạo sản phẩm kèm xóa ảnh Cloudinary nếu bị từ chối',
        },
        {
          en: 'Web Admin/Shop portals (product, combo, mystery box, CKEditor blog, review monitoring) & React Native STOMP chat',
          vi: 'Cổng Web Admin/Shop (sản phẩm, combo, mystery box, blog CKEditor, giám sát đánh giá) & Mobile STOMP chat',
        },
      ],
      proposedFutureImprovements: [
        {
          en: 'Migrate the in-memory IP rate limiter to a distributed Redis store when scaling horizontally across multiple backend nodes.',
          vi: 'Chuyển bộ đếm rate limit từ in-memory sang Redis phân tán khi hệ thống mở rộng nhiều instance backend.',
        },
        {
          en: 'Add automated integration test suites for end-to-end campaign settlement and PayOS webhook retries.',
          vi: 'Bổ sung bộ kiểm thử tích hợp tự động cho luồng đối soát chiến dịch và retry webhook PayOS.',
        },
      ],
      frontendImplementation: {
        en: 'Built with React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query, Zustand, React Hook Form + Zod, and STOMP/SockJS. Implemented Hub/Campaign admin views, shop product/combo/mystery-box flows, image-search modal, farmer onboarding tour, and TypeScript build fixes; mobile screens built in Expo Router + NativeWind.',
        vi: 'Phát triển với React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query, Zustand, React Hook Form + Zod và STOMP/SockJS. Trực tiếp xây dựng các màn hình Admin Hub/Campaign, Shop Portal, modal tìm kiếm ảnh, onboarding tour và các màn hình ví/khiếu nại/chat trên React Native Expo.',
      },
      backendImplementation: {
        en: 'Built on Java 21 and Spring Boot 3.5. Implemented HandlerInterceptor allow-list scoping, DB-backed status verification on every admin request, Google Cloud Vision image search + Sliding Window Log rate limiter (10 req/min/IP), Gemini integration, and modularized campaign/hub services.',
        vi: 'Xây dựng trên Java 21 và Spring Boot 3.5. Triển khai HandlerInterceptor allow-list cho sub-admin, kiểm tra trạng thái ACTIVE trực tiếp từ DB, tìm kiếm ảnh bằng Google Cloud Vision kèm Sliding Window Log rate limiter (10 req/phút/IP), tích hợp Gemini AI và tách nhỏ service layer.',
      },
      databaseDesign: {
        en: 'Relational schema managed with Spring Data JPA / Hibernate (MySQL 8.0 in production Docker Compose; SQL Server supported in team configs), modeling users, roles, managed hubs/campaigns, products, combos, mystery boxes, carts, orders, wallets, and moderation results.',
        vi: 'Cơ sở dữ liệu quan hệ với Spring Data JPA / Hibernate (MySQL 8.0 trong docker-compose.prod.yml), quản lý thực thể người dùng, phân quyền Hub/Campaign, sản phẩm, combo, mystery box, giỏ hàng, đơn hàng, ví và kết quả kiểm duyệt ảnh.',
      },
      architecture: {
        en: '3-tier architecture: React SPA & Expo Mobile clients communicate over HTTPS/WSS through Cloudflare DNS/SSL and Caddy reverse proxy to a containerized Spring Boot backend + MySQL 8.0 database deployed via GitHub Actions.',
        vi: 'Kiến trúc 3 tầng: React Web & Expo Mobile kết nối qua Cloudflare DNS/SSL và Caddy reverse proxy tới backend Spring Boot đóng gói Docker + MySQL 8.0, tự động deploy qua GitHub Actions.',
      },
      technicalDecisions: [
        {
          en: 'Used HandlerInterceptor + live DB status check for Sub-Admins so locked accounts lose access immediately without waiting for JWT expiration.',
          vi: 'Dùng HandlerInterceptor kết hợp truy vấn trạng thái DB cho Sub-Admin để thu hồi quyền ngay lập tức khi tài khoản bị khóa thay vì chờ JWT hết hạn.',
        },
        {
          en: 'Built an in-memory Sliding Window Log (ConcurrentHashMap + ConcurrentLinkedDeque) for image search rate limiting to protect Google Vision quota and RAM without adding a Redis dependency.',
          vi: 'Tự cài đặt Sliding Window Log in-memory (ConcurrentHashMap + ConcurrentLinkedDeque) để bảo vệ quota Google Vision và RAM mà không phải dựng thêm Redis.',
        },
        {
          en: 'Switched Docker runtime image to eclipse-temurin:21-jre-jammy (glibc) instead of Alpine (musl) for gRPC netty-tcnative compatibility with Google Cloud Vision.',
          vi: 'Chuyển runtime Docker sang Ubuntu Jammy (glibc) thay cho Alpine (musl) để tương thích thư viện native gRPC netty-tcnative của Google Cloud Vision.',
        },
      ],
      challengesAndSolutions: [
        {
          challenge: {
            en: 'Concurrent "Add to Cart" requests for the same user triggered UNIQUE key collisions on carts.user_id and quantity drift.',
            vi: 'Các request thêm giỏ hàng đồng thời từ cùng một user gây lỗi trùng UNIQUE key carts.user_id và sai lệch số lượng.',
          },
          solution: {
            en: 'Serialized cart initialization and updates by acquiring PESSIMISTIC_WRITE locks on the User row followed by the Cart row inside a transactional boundary.',
            vi: 'Tuần tự hóa thao tác tạo và cập nhật giỏ hàng bằng @Lock(LockModeType.PESSIMISTIC_WRITE) trên dòng User rồi tới Cart trong transaction.',
          },
        },
        {
          challenge: {
            en: 'Image moderation needed to reject non-agricultural or cooked items reliably without leaving orphan files in Cloudinary.',
            vi: 'Cần chặn chính xác ảnh món đã nấu chín hoặc phi nông sản mà không để lại ảnh rác trên Cloudinary.',
          },
          solution: {
            en: 'Added pre-create moderation thresholds excluding overly generic food labels and implemented automatic Cloudinary cleanup on moderation rejection.',
            vi: 'Thiết lập ngưỡng kiểm duyệt loại bỏ nhãn chung chung và tự động xóa file trên Cloudinary khi kiểm duyệt từ chối.',
          },
        },
      ],
    },
  },
  {
    slug: 'pet-eye',
    name: 'PET_EYE — Pet Health & Boarding Platform',
    tagline: {
      en: 'Pet care booking, shop wallet settlement, voucher management, and financial transaction dashboard.',
      vi: 'Nền tảng đặt lịch chăm sóc & lưu trú thú cưng kèm hệ thống ví shop, voucher và dashboard đối soát tài chính.',
    },
    shortDescription: {
      en: 'Multi-role pet service booking and financial management platform across web and Flutter mobile.',
      vi: 'Hệ thống đặt lịch dịch vụ thú cưng và quản lý giao dịch tài chính đa vai trò trên nền tảng web và ứng dụng Flutter.',
    },
    categoryLabel: {
      en: 'Business Web App & Custom Full-stack',
      vi: 'Ứng dụng Quản lý & Full-stack',
    },
    serviceCategories: ['business-apps', 'custom-fullstack'],
    roleLabel: {
      en: 'Backend & Fullstack Developer (Team Project)',
      vi: 'Lập trình viên Backend & Fullstack (Dự án nhóm)',
    },
    ownershipType: 'team',
    period: '04/2026 – 08/2026',
    screenshot: '/screenshots/pet-eye.png',
    screenshotCaption: {
      en: 'Live screenshot captured from https://pet-eye-fe.vercel.app.',
      vi: 'Ảnh chụp thực tế từ bản triển khai live tại https://pet-eye-fe.vercel.app.',
    },
    mainFeatures: [
      {
        en: 'Multi-role Transaction APIs (Customer, Shop, Admin) with parameterized JPQL filtering',
        vi: 'API quản lý giao dịch đa vai trò (Khách hàng, Shop, Admin) với bộ lọc JPQL đa tham số',
      },
      {
        en: 'Shop wallet balance, withdrawal tracking, and voucher management system',
        vi: 'Hệ thống ví doanh thu shop, theo dõi rút tiền và quản lý mã giảm giá (voucher)',
      },
      {
        en: 'Admin financial dashboard with interactive revenue charts & full-dataset Excel export',
        vi: 'Admin Dashboard biểu đồ doanh thu trực quan và xuất báo cáo Excel toàn bộ dữ liệu lọc',
      },
      {
        en: 'Flutter mobile client for pet booking, medical record viewing, and real-time STOMP chat',
        vi: 'Ứng dụng Flutter đặt lịch, xem hồ sơ bệnh án thú cưng và nhắn tin thời gian thực STOMP',
      },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3.5',
      'JPA / Hibernate',
      'PayOS',
      'React 19',
      'TypeScript',
      'ApexCharts / Recharts',
      'XLSX Export',
      'Flutter / Dart',
      'STOMP / WebSocket',
      'Vercel',
    ],
    githubRepos: [
      { label: { en: 'Backend (PET_EYE_BE)', vi: 'Backend (PET_EYE_BE)' }, url: 'https://github.com/PetEyeGit/PET_EYE_BE' },
      { label: { en: 'Web FE (pet-eye-fe)', vi: 'Web FE (pet-eye-fe)' }, url: 'https://github.com/Vu-Sang/pet-eye-fe' },
      { label: { en: 'Mobile (PRM393 APP)', vi: 'Mobile (PRM393 APP)' }, url: 'https://github.com/PRM393-BOOKING-APP/APP' },
    ],
    liveDemoUrl: 'https://pet-eye-fe.vercel.app',
    liveDemoStatusNote: {
      en: 'Frontend is live on Vercel; backend APIs require the team server environment to process live transactions.',
      vi: 'Frontend đang chạy live trên Vercel; các thao tác giao dịch thực cần kết nối môi trường server của nhóm.',
    },
    caseStudy: {
      businessProblem: {
        en: 'Pet boarding shops and platform administrators needed transparent tracking across PayOS online payments, cash deposits, shop wallet payouts, and promotional vouchers without manual accounting errors.',
        vi: 'Các cơ sở chăm sóc thú cưng và quản trị viên cần theo dõi minh bạch giữa thanh toán PayOS, tiền cọc tại quầy, đối soát ví shop và voucher mà không bị sai lệch sổ sách.',
      },
      targetUsers: {
        en: 'Pet owners booking care/boarding services, Pet Shop owners tracking revenue and payouts, and Platform Admins monitoring transactions.',
        vi: 'Chủ nuôi thú cưng đặt lịch dịch vụ, Chủ shop theo dõi ví/doanh thu và Admin quản trị giao dịch toàn sàn.',
      },
      solutionOverview: {
        en: 'A unified platform combining Java Spring Boot financial & booking APIs, a React TypeScript web portal with Admin analytics, and a Flutter mobile app for booking and real-time communication.',
        vi: 'Nền tảng kết hợp API tài chính & đặt lịch bằng Java Spring Boot, Web React TypeScript cho Admin/Shop/Khách hàng và ứng dụng Flutter đa nền tảng.',
      },
      implementedFunctionality: [
        {
          en: 'Customer, Shop, and Admin transaction endpoints supporting pagination and multi-criteria filtering (shopId, status, type, PAYOS/CASH source, keyword search)',
          vi: 'Các endpoint giao dịch phân trang cho Khách hàng, Shop và Admin hỗ trợ lọc theo shop, trạng thái, loại giao dịch, nguồn tiền (PayOS/Cash) và từ khóa',
        },
        {
          en: 'Shop wallet credit aggregation, admin revenue calculation, and voucher entity/controller/service CRUD',
          vi: 'Tổng hợp doanh thu ví shop, thống kê doanh thu toàn sàn và hệ thống quản lý voucher',
        },
        {
          en: 'AdminDashboard & AdminTransactions pages with interactive charts and full-dataset Excel reconciliation export',
          vi: 'Trang AdminDashboard và AdminTransactions với biểu đồ doanh thu và chức năng xuất Excel toàn bộ dữ liệu khớp bộ lọc',
        },
        {
          en: 'Flutter screens for booking flow, shop dashboard, pet medical record detail, pagination, and review filtering',
          vi: 'Màn hình Flutter đặt lịch, dashboard shop, chi tiết bệnh án thú cưng, phân trang và bộ lọc đánh giá',
        },
      ],
      proposedFutureImprovements: [
        {
          en: 'Move multi-column transaction search from JPQL LIKE queries to indexed full-text search or Criteria/Specification with composite database indexes as transaction volume scales.',
          vi: 'Nâng cấp truy vấn tìm kiếm giao dịch từ JPQL LIKE sang composite index hoặc full-text search khi dữ liệu giao dịch tăng lớn.',
        },
        {
          en: 'Add automated CSV/Excel background job generation for very large date ranges.',
          vi: 'Chuyển xuất báo cáo Excel sang tác vụ nền (async export) khi xuất dữ liệu nhiều tháng.',
        },
      ],
      frontendImplementation: {
        en: 'Built AdminDashboard and AdminTransactions in React 19 + TypeScript (deployed on Vercel with vercel.json SPA routing), using ApexCharts/Recharts for financial visualization and SheetJS (XLSX) for formatted Excel export.',
        vi: 'Phát triển trang AdminDashboard và AdminTransactions bằng React 19 + TypeScript (deploy trên Vercel), dùng ApexCharts/Recharts vẽ biểu đồ doanh thu và thư viện XLSX xuất file Excel đối soát.',
      },
      backendImplementation: {
        en: 'Developed TransactionController, TransactionServiceImpl, WalletServiceImpl, AdminController, and Voucher management in Java 21 / Spring Boot 3.5 with timezone handling and transactional date adjustments.',
        vi: 'Xây dựng TransactionController, TransactionServiceImpl, WalletServiceImpl, AdminController và module Voucher trên Java 21 / Spring Boot 3.5, xử lý chuẩn hóa múi giờ và cập nhật ngày giao dịch trong @Transactional.',
      },
      databaseDesign: {
        en: 'JPA/Hibernate relational entities linking Users, Shops, Bookings, Transactions (PayOS order codes & payment methods), ShopWallets, WithdrawalRequests, and Vouchers.',
        vi: 'Mô hình thực thể JPA/Hibernate liên kết User, Shop, Booking, Transaction (lưu payosOrderCode, paymentMethod), ShopWallet, WithdrawalRequest và Voucher.',
      },
      architecture: {
        en: 'RESTful Spring Boot backend + STOMP WebSocket messaging serving both a Vercel-hosted React SPA and a Flutter mobile client.',
        vi: 'Backend Spring Boot cung cấp REST API + STOMP WebSocket phục vụ đồng thời React Web SPA (Vercel) và ứng dụng di động Flutter.',
      },
      technicalDecisions: [
        {
          en: 'Updated Excel export in AdminTransactions to fetch all matching records (size = totalElements) instead of exporting only the currently paginated table view.',
          vi: 'Điều chỉnh hàm xuất Excel gọi API lấy toàn bộ bản ghi khớp bộ lọc thay vì chỉ xuất 1 trang đang hiển thị trên bảng.',
        },
        {
          en: 'Standardized cash deposit and PayOS transaction descriptions at the repository/service level for consistent financial auditing.',
          vi: 'Chuẩn hóa mô tả giao dịch tiền mặt và PayOS ở tầng repository/service để thống nhất dữ liệu đối soát.',
        },
      ],
      challengesAndSolutions: [
        {
          challenge: {
            en: 'Admin financial reports showed mismatched daily totals due to server/client timezone discrepancies and paginated export truncation.',
            vi: 'Báo cáo tài chính bị lệch ngày do khác biệt múi giờ và file Excel xuất ra bị thiếu dòng do chỉ lấy trang hiện tại.',
          },
          solution: {
            en: 'Aligned timezone handling in admin transaction queries and updated handleExportExcel to fetch the full filtered dataset with loading toast feedback.',
            vi: 'Chuẩn hóa xử lý timezone ở API admin transaction và sửa handleExportExcel tải đầy đủ tập dữ liệu đã lọc kèm trạng thái loading.',
          },
        },
      ],
    },
  },
  {
    slug: 'hai-san-co-tien',
    name: 'Hải Sản Cô Tiến — Seafood Showcase Website',
    tagline: {
      en: 'Brand storytelling and seasonal seafood catalog website for a local Phú Quý / Phan Thiết business.',
      vi: 'Website giới thiệu thương hiệu và bảng sản vật hải sản theo mùa cho tiệm Hải Sản Cô Tiến (Phú Quý • Phan Thiết).',
    },
    shortDescription: {
      en: 'A standalone responsive business website built to showcase fresh island seafood and drive direct customer orders via Zalo, phone, and contact modal.',
      vi: 'Website giới thiệu sản phẩm độc lập, tối ưu thiết bị di động giúp trưng bày hải sản đảo Phú Quý và chuyển đổi khách đặt hàng trực tiếp qua Zalo/điện thoại.',
    },
    categoryLabel: {
      en: 'Website Development',
      vi: 'Phát triển Website',
    },
    serviceCategories: ['website-dev'],
    roleLabel: {
      en: 'Solo Full-stack / Frontend Developer',
      vi: 'Phát triển Độc lập (Solo Build)',
    },
    ownershipType: 'personal',
    period: '09/2026',
    screenshot: '/screenshots/haisancotien.png',
    screenshotCaption: {
      en: 'Live screenshot captured from https://temporary-fleet-glacier-wclu0i0.vercel.app.',
      vi: 'Ảnh chụp thực tế từ website đang chạy live tại https://temporary-fleet-glacier-wclu0i0.vercel.app.',
    },
    mainFeatures: [
      {
        en: 'Hero storytelling section, regional Phú Quý introduction & 360/spherical visual component (Three.js)',
        vi: 'Giao diện giới thiệu thương hiệu, vùng biển Phú Quý và khối trình diễn trực quan Three.js (PanoramaSphere)',
      },
      {
        en: 'Categorized seafood showcase, featured product spotlight & seasonal catalog table',
        vi: 'Danh mục hải sản phân nhóm, sản phẩm chủ lực (Mực một nắng) và bảng sản vật theo mùa',
      },
      {
        en: 'Interactive Product Detail lightbox modal & context-aware Direct Contact modal',
        vi: 'Lightbox xem chi tiết từng sản phẩm và modal liên hệ tự động điền ngữ cảnh sản phẩm đang xem',
      },
      {
        en: 'Mobile sticky action bar (Call / Zalo / Quick Inquiry) for one-tap mobile conversion',
        vi: 'Thanh tác vụ cố định trên điện thoại (Gọi điện / Zalo / Đặt hàng) tối ưu thao tác một chạm',
      },
    ],
    techStack: [
      'React 19',
      'Vite 8',
      'Tailwind CSS v4',
      'Three.js',
      'Lucide React',
      'Oxlint',
      'Vercel',
    ],
    githubRepos: [
      { label: { en: 'Repository (haisancotien)', vi: 'Mã nguồn (haisancotien)' }, url: 'https://github.com/it-lowtech2704/haisancotien' },
    ],
    liveDemoUrl: 'https://temporary-fleet-glacier-wclu0i0.vercel.app',
    caseStudy: {
      businessProblem: {
        en: 'A local seafood business sourcing directly from Phú Quý Island needed a credible online presence to present daily catch varieties, preparation quality, and direct ordering channels instead of relying only on scattered social posts.',
        vi: 'Cửa hàng hải sản đánh bắt trực tiếp tại đảo Phú Quý cần một website chỉn chu để giới thiệu sản vật theo ngày, quy trình chế biến và kênh đặt hàng trực tiếp thay vì chỉ đăng bài rời rạc trên mạng xã hội.',
      },
      targetUsers: {
        en: 'Retail customers and families in Phan Thiết / neighboring areas looking to browse fresh seafood and place direct orders.',
        vi: 'Khách hàng cá nhân và gia đình tại Phan Thiết / khu vực lân cận muốn xem bảng hải sản và đặt mua nhanh.',
      },
      solutionOverview: {
        en: 'Designed and built a dark ocean-themed SPA with structured visual storytelling, interactive product modals, seasonal catalog browsing, and instant contact handoff (Phone / Zalo / ContactModal).',
        vi: 'Thiết kế và xây dựng Single Page Application mang chủ đề đại dương với mạch kể chuyện rõ ràng, modal xem chi tiết sản phẩm, bảng sản vật theo mùa và nút kết nối Zalo/hotline tức thì.',
      },
      implementedFunctionality: [
        {
          en: 'Responsive navigation, Hero banner, PhuQuyIntro, SeafoodShowcase, FeaturedProduct, SeafoodCatalog, and StorySection',
          vi: 'Đầy đủ các phần: Navbar, Hero, PhuQuyIntro, SeafoodShowcase, FeaturedProduct, SeafoodCatalog và StorySection',
        },
        {
          en: 'PanoramaSphere interactive visual built with Three.js',
          vi: 'Thành phần trình diễn không gian biển tương tác bằng Three.js (PanoramaSphere)',
        },
        {
          en: 'ProductModal detail preview & ContactModal pre-filled with the selected seafood item',
          vi: 'ProductModal xem chi tiết món và ContactModal tự động gắn tên sản phẩm khách đang quan tâm',
        },
        {
          en: 'MobileStickyBar for quick phone/Zalo actions on mobile screens',
          vi: 'MobileStickyBar giúp khách dùng điện thoại gọi hoặc nhắn Zalo ngay lập tức',
        },
      ],
      proposedFutureImprovements: [
        {
          en: 'Connect a lightweight headless CMS or Google Sheet/Supabase inventory feed so the shop owner can update daily catch prices without code edits.',
          vi: 'Kết nối CMS nhẹ hoặc bảng dữ liệu Supabase/Google Sheets để chủ tiệm tự cập nhật giá hải sản theo ngày mà không cần sửa code.',
        },
        {
          en: 'Integrate a full checkout flow backed by an order API if online prepayment is needed later.',
          vi: 'Mở rộng giỏ hàng thành quy trình đặt đơn có lưu database nếu cửa hàng triển khai thanh toán trực tuyến.',
        },
      ],
      frontendImplementation: {
        en: 'Built as a lightweight React 19 + Vite 8 + Tailwind CSS v4 SPA with clean component separation (`Navbar`, `SeafoodCatalog`, `ProductModal`, `ContactModal`, `MobileStickyBar`) and linted with Oxlint.',
        vi: 'Xây dựng bằng React 19 + Vite 8 + Tailwind CSS v4 với cấu trúc component tách biệt rõ ràng và kiểm tra chất lượng mã bằng Oxlint.',
      },
      backendImplementation: {
        en: 'Client-side static web application (no custom backend server needed). Inquiries hand off directly to Phone, Zalo, and Facebook contact channels.',
        vi: 'Ứng dụng web tĩnh phía client (không cần vận hành backend riêng), chuyển đổi trực tiếp sang kênh Điện thoại, Zalo và Facebook.',
      },
      databaseDesign: {
        en: 'Structured static catalog data inside the frontend bundle for instant page load and zero database hosting cost.',
        vi: 'Dữ liệu danh mục sản phẩm được cấu trúc tĩnh ngay trong bundle để tải trang tức thì và không tốn chi phí duy trì database.',
      },
      architecture: {
        en: 'Static Single Page Application built with Vite and deployed on Vercel CDN with SPA routing.',
        vi: 'Kiến trúc Static SPA build bằng Vite và triển khai trực tiếp trên CDN của Vercel.',
      },
      technicalDecisions: [
        {
          en: 'Used a context-aware ContactModal + MobileStickyBar instead of forcing users through an account-based checkout, matching real local seafood buying behavior.',
          vi: 'Chọn ContactModal gắn ngữ cảnh sản phẩm + thanh MobileStickyBar thay vì ép khách tạo tài khoản thanh toán, phù hợp thói quen mua hải sản thực tế.',
        },
        {
          en: 'Kept hosting zero-cost on Vercel static CDN while preserving fast first-load performance.',
          vi: 'Tối ưu triển khai tĩnh trên Vercel để đạt tốc độ tải nhanh và chi phí vận hành bằng 0.',
        },
      ],
      challengesAndSolutions: [
        {
          challenge: {
            en: 'Large seafood photography assets (~1MB each) and Three.js canvas needed smooth rendering alongside mobile usability.',
            vi: 'Hình ảnh sản phẩm độ phân giải cao và canvas Three.js cần hiển thị mượt mà mà không gây rối thao tác trên điện thoại.',
          },
          solution: {
            en: 'Structured progressive visual sections with dedicated modal inspection and a compact sticky mobile action bar.',
            vi: 'Chia tầng nội dung hợp lý, gom chi tiết vào modal riêng và bổ sung thanh thao tác nhanh gọn cho màn hình di động.',
          },
        },
      ],
    },
  },
  {
    slug: 'palma-organics',
    name: 'Palma Organics (MYPHAM) — Brand Showcase',
    tagline: {
      en: 'Modern Next.js product landing page highlighting natural coconut hair-care formulations.',
      vi: 'Landing page thương hiệu mỹ phẩm thiên nhiên xây dựng bằng Next.js 16 & TypeScript.',
    },
    shortDescription: {
      en: 'A clean, editorial brand and product showcase website for Palma Organics built with Next.js App Router and Tailwind CSS v4.',
      vi: 'Website giới thiệu thương hiệu và dòng sản phẩm chăm sóc tóc thiên nhiên Palma Organics trên nền tảng Next.js App Router.',
    },
    categoryLabel: {
      en: 'Website Development',
      vi: 'Phát triển Website',
    },
    serviceCategories: ['website-dev'],
    roleLabel: {
      en: 'Solo Frontend Developer',
      vi: 'Phát triển Độc lập (Solo Build)',
    },
    ownershipType: 'personal',
    period: '06/2026 – 07/2026',
    screenshot: '/screenshots/mypham.png',
    screenshotCaption: {
      en: 'Live screenshot captured from https://mypham-gamma.vercel.app.',
      vi: 'Ảnh chụp thực tế từ website đang chạy live tại https://mypham-gamma.vercel.app.',
    },
    mainFeatures: [
      {
        en: 'VideoHero opening section paired with brand story and ingredient breakdown',
        vi: 'Phần mở đầu VideoHero kết hợp câu chuyện thương hiệu và phân tích thành phần tự nhiên',
      },
      {
        en: 'ProductShowcase & USPSection highlighting key product differentiators',
        vi: 'Khu vực ProductShowcase và USPSection làm nổi bật giá trị cốt lõi của sản phẩm',
      },
      {
        en: 'Shared Header, Logo, and Footer layout architecture in Next.js App Router',
        vi: 'Cấu trúc layout dùng chung Header, Logo, Footer theo chuẩn Next.js App Router',
      },
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Lucide React',
      'ESLint',
      'Vercel',
    ],
    githubRepos: [
      { label: { en: 'Repository (MYPHAM)', vi: 'Mã nguồn (MYPHAM)' }, url: 'https://github.com/it-lowtech2704/MYPHAM' },
    ],
    liveDemoUrl: 'https://mypham-gamma.vercel.app',
    caseStudy: {
      businessProblem: {
        en: 'Consumer skincare and hair-care brands require visual trust, transparent ingredient storytelling, and crisp product presentation before buyers feel confident ordering.',
        vi: 'Thương hiệu chăm sóc cá nhân cần truyền tải sự tin cậy về nguồn gốc nguyên liệu thiên nhiên và hình ảnh chỉn chu trước khi khách hàng quyết định mua.',
      },
      targetUsers: {
        en: 'Online consumers exploring natural coconut hair-care products and brand partners.',
        vi: 'Khách hàng tiêu dùng tìm hiểu sản phẩm chăm sóc tóc từ dầu dừa thiên nhiên và đối tác phân phối.',
      },
      solutionOverview: {
        en: 'Built a focused brand showcase landing site with modular Next.js components (`VideoHero`, `BrandStory`, `Ingredients`, `ProductShowcase`, `USPSection`).',
        vi: 'Xây dựng trang giới thiệu thương hiệu tập trung vào trải nghiệm thị giác bằng các module Next.js tách biệt (`VideoHero`, `BrandStory`, `Ingredients`, `ProductShowcase`, `USPSection`).',
      },
      implementedFunctionality: [
        {
          en: 'Modular landing sections: VideoHero, BrandStory, Ingredients, ProductShowcase, and USPSection',
          vi: 'Các section hoàn chỉnh: VideoHero, BrandStory, Ingredients, ProductShowcase và USPSection',
        },
        {
          en: 'Responsive Header, brand Logo, and Footer components with Next.js App Router metadata',
          vi: 'Header, Logo, Footer responsive kết hợp cấu hình metadata trong Next.js App Router',
        },
      ],
      proposedFutureImprovements: [
        {
          en: 'Add dynamic product detail routes (`/products/[slug]`), customer inquiry form, or lightweight CMS integration for seasonal promotions.',
          vi: 'Bổ sung trang chi tiết từng dòng sản phẩm (`/products/[slug]`), form tư vấn khách hàng hoặc CMS cho các chiến dịch khuyến mãi.',
        },
      ],
      frontendImplementation: {
        en: 'Developed using Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Lucide icons, organized cleanly under `src/components/palma/` and `src/components/shared/`.',
        vi: 'Phát triển với Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 và Lucide icons, tổ chức module rõ ràng theo `palma/` và `shared/`.',
      },
      backendImplementation: {
        en: 'Static marketing storefront (no custom backend server required for the current showcase scope).',
        vi: 'Trang showcase tĩnh phía Next.js (chưa cần backend riêng ở phạm vi giới thiệu thương hiệu hiện tại).',
      },
      databaseDesign: {
        en: 'No database required in the current static showcase phase; ready to attach headless CMS or PostgreSQL/Supabase if catalog expands.',
        vi: 'Chưa cần cơ sở dữ liệu ở giai đoạn showcase tĩnh; dễ dàng gắn thêm headless CMS hoặc PostgreSQL khi mở rộng.',
      },
      architecture: {
        en: 'Next.js App Router web application deployed on Vercel edge/CDN.',
        vi: 'Ứng dụng Next.js App Router triển khai trên nền tảng Vercel.',
      },
      technicalDecisions: [
        {
          en: 'Separated brand-specific sections (`palma/*`) from reusable layout primitives (`shared/*`) so new product lines can be added rapidly.',
          vi: 'Tách riêng component đặc thù thương hiệu (`palma/*`) và layout dùng chung (`shared/*`) để dễ nhân bản cho các dòng sản phẩm mới.',
        },
      ],
      challengesAndSolutions: [
        {
          challenge: {
            en: 'Keeping full-bleed hero imagery readable across varying screen widths.',
            vi: 'Đảm bảo chữ và nút CTA trên nền ảnh hero toàn màn hình luôn rõ nét trên nhiều kích thước màn hình.',
          },
          solution: {
            en: 'Balanced typography hierarchy, pill badges, and high-contrast CTA buttons over the hero backdrop.',
            vi: 'Cân chỉnh độ tương phản typography, pill badge và nút CTA nổi bật trên nền ảnh sản phẩm.',
          },
        },
      ],
    },
  },
  {
    slug: 'sba301',
    name: 'SBA301 — Cinema & Movie Platform',
    tagline: {
      en: 'Full-stack movie streaming & payment platform with JWT security, Flyway migrations, and Railway + Vercel deployment.',
      vi: 'Nền tảng xem phim & thanh toán trực tuyến với bảo mật JWT stateless, Flyway migrations và triển khai Railway + Vercel.',
    },
    shortDescription: {
      en: 'A full-stack movie platform featuring stateless JWT authentication, admin movie/user management, SePay QR integration, and memory-tuned Docker deployment.',
      vi: 'Ứng dụng xem phim full-stack tích hợp xác thực JWT stateless, quản trị phim/người dùng, thanh toán SePay QR và tối ưu Docker chạy trên Railway.',
    },
    categoryLabel: {
      en: 'Custom Full-stack Applications',
      vi: 'Ứng dụng Full-stack',
    },
    serviceCategories: ['custom-fullstack'],
    roleLabel: {
      en: 'Backend & Fullstack Developer (Team Project)',
      vi: 'Lập trình viên Backend & Fullstack (Dự án nhóm)',
    },
    ownershipType: 'team',
    period: '05/2026 – 07/2026',
    screenshot: '/screenshots/sba301.png',
    screenshotCaption: {
      en: 'Live frontend UI captured from https://sba-301-frontend.vercel.app (frontend is live; Railway backend is only spun up during active demos).',
      vi: 'Ảnh chụp giao diện thực tế từ https://sba-301-frontend.vercel.app (Frontend đang chạy live; Backend trên Railway chỉ bật khi demo).',
    },
    mainFeatures: [
      {
        en: 'Stateless Spring Security 7 / Boot 4 JWT filter chain with BCrypt and role-based endpoint guards',
        vi: 'Cấu hình Spring Security stateless với JWT filter, mã hóa BCrypt và phân quyền USER / ADMIN',
      },
      {
        en: '9 versioned Flyway SQL migrations for MySQL schema integrity & analytics filtering',
        vi: 'Quản lý vòng đời schema MySQL qua 9 file migration Flyway và bộ lọc thống kê phim đang hoạt động',
      },
      {
        en: 'Admin management for users (ban/delete guards), films, categories, and payment search',
        vi: 'Trang quản trị người dùng (chặn tự khóa admin), phim, thể loại và tìm kiếm lịch sử thanh toán',
      },
      {
        en: 'Multi-stage Alpine Dockerfile tuned for Railway (-Xmx160m, UseSerialGC) + Vercel CORS',
        vi: 'Tối ưu Alpine Dockerfile (-Xmx160m, UseSerialGC) chạy vừa giới hạn RAM Railway + CORS động cho Vercel',
      },
    ],
    techStack: [
      'Java 17',
      'Spring Boot 4',
      'Spring Security (JWT)',
      'Flyway',
      'MySQL',
      'Spring AI',
      'React 19',
      'Vite',
      'Tailwind CSS v4',
      'Recharts',
      'Docker',
      'Railway & Vercel',
    ],
    githubRepos: [
      { label: { en: 'Backend (SBA301_PROJECT)', vi: 'Backend (SBA301_PROJECT)' }, url: 'https://github.com/SBA-BIG-PROJECT/SBA301_PROJECT' },
      { label: { en: 'Frontend (SBA301_FRONTEND)', vi: 'Frontend (SBA301_FRONTEND)' }, url: 'https://github.com/SBA-BIG-PROJECT/SBA301_FRONTEND' },
    ],
    liveDemoUrl: 'https://sba-301-frontend.vercel.app',
    liveDemoStatusNote: {
      en: 'Frontend UI is live on Vercel; the Railway backend service may be paused between demo sessions, so movie list calls show an offline notice when paused.',
      vi: 'Giao diện Frontend đang mở tại Vercel; Backend trên Railway có thể ở trạng thái tạm dừng ngoài giờ demo nên danh sách phim sẽ báo chưa kết nối backend.',
    },
    caseStudy: {
      businessProblem: {
        en: 'Building a subscription/pay-per-stream movie portal requires strict separation between public catalog browsing, authenticated video playback tokens, admin moderation, and automated database migrations under tight cloud memory limits.',
        vi: 'Nền tảng xem phim trực tuyến cần tách bạch rõ luồng duyệt phim công khai, token phát video có thời hạn, quyền quản trị an toàn và triển khai được trên server đám mây giới hạn RAM.',
      },
      targetUsers: {
        en: 'Viewers browsing/streaming movies and submitting reviews, and Admins managing catalog, user bans, payments, and analytics.',
        vi: 'Người xem phim/đánh giá và Quản trị viên quản lý kho phim, người dùng, thanh toán và biểu đồ thống kê.',
      },
      solutionOverview: {
        en: 'A Spring Boot 4 + React 19 full-stack application with stateless JWT auth, Flyway-versioned MySQL schema, SePay QR payment integration, and separate Railway (BE) + Vercel (FE) hosting.',
        vi: 'Ứng dụng full-stack Spring Boot 4 + React 19 sử dụng JWT stateless, Flyway quản lý schema MySQL, tích hợp thanh toán QR SePay và tách hạ tầng Railway (BE) + Vercel (FE).',
      },
      implementedFunctionality: [
        {
          en: 'SecurityConfig stateless SecurityFilterChain, JWT auth/refresh/logout, and role-protected admin endpoints',
          vi: 'SecurityFilterChain stateless với JWT filter, refresh token, logout và phân quyền endpoint admin',
        },
        {
          en: 'Admin user ban/delete safety checks, film/category CRUD fixes, payment search, and active-movie analytics filtering',
          vi: 'Xử lý nghiệp vụ khóa/xóa người dùng an toàn (chặn khóa nhầm admin), CRUD phim/thể loại, tìm kiếm thanh toán và lọc biểu đồ admin',
        },
        {
          en: 'Flyway V1–V9 SQL migrations covering core tables, chat, activities, recommendations, refresh tokens, and admin features',
          vi: '9 bản migration Flyway (V1–V9) quản lý toàn bộ bảng core, chat, hoạt động, gợi ý, refresh token và tính năng admin',
        },
        {
          en: 'Multi-stage Eclipse Temurin 17 Alpine Dockerfile + dynamic Vercel subdomain CORS rules',
          vi: 'Multi-stage Dockerfile Java 17 Alpine + cấu hình CORS động cho domain Vercel',
        },
      ],
      proposedFutureImprovements: [
        {
          en: 'Keep the Railway backend service warm or configure health-check wakeups for uninterrupted public live demos.',
          vi: 'Duy trì gói chạy thường trực trên Railway nếu mở bản demo công khai 24/7 cho nhà tuyển dụng.',
        },
        {
          en: 'Expand automated unit & MockMvc security test coverage across payment webhooks.',
          vi: 'Mở rộng unit test và MockMvc test cho luồng webhook thanh toán.',
        },
      ],
      frontendImplementation: {
        en: 'Built with React 19, Vite 8, Tailwind CSS v4, Axios, React Router v7, and Recharts; resolved admin header/chart issues and deployed with `vercel.json` SPA rewrites.',
        vi: 'Xây dựng với React 19, Vite 8, Tailwind CSS v4, Axios, React Router v7 và Recharts; xử lý lỗi header/chart admin và triển khai lên Vercel kèm `vercel.json`.',
      },
      backendImplementation: {
        en: 'Java 17 + Spring Boot 4 backend implementing JWT security filters, AES/BCrypt handling fixes, MapStruct mapping, payment search endpoints, and Railway deployment optimization.',
        vi: 'Backend Java 17 + Spring Boot 4 cấu hình JWT security filter, sửa lỗi mã hóa đăng nhập, MapStruct mapper, tìm kiếm giao dịch thanh toán và cấu hình deploy Railway.',
      },
      databaseDesign: {
        en: 'MySQL database with `ddl-auto: validate` enforced against 9 Flyway migration scripts (`V1` through `V9`), ensuring schema consistency between local and Railway environments.',
        vi: 'Cơ sở dữ liệu MySQL bật `ddl-auto: validate` đối chiếu chặt với 9 file Flyway migration (`V1`–`V9`) đảm bảo đồng nhất schema giữa máy local và Railway.',
      },
      architecture: {
        en: 'Decoupled SPA (Vercel) calling a containerized Spring Boot API (Railway) connected to cloud MySQL with HikariCP connection pooling.',
        vi: 'Kiến trúc tách biệt Frontend SPA (Vercel) gọi Spring Boot API đóng gói Docker (Railway) kết nối MySQL qua HikariCP.',
      },
      technicalDecisions: [
        {
          en: 'Added explicit JVM flags (`-Xmx160m`, `-Xss256k`, `-XX:+UseSerialGC`, TieredStopAtLevel=1) and capped HikariCP/Tomcat threads (`max: 20`) to prevent OOM kills on Railway free/low-memory tiers.',
          vi: 'Cấu hình cờ JVM (`-Xmx160m`, `-Xss256k`, `-XX:+UseSerialGC`) và giới hạn Tomcat threads/Hikari pool để tránh lỗi tràn RAM OOM trên gói nhỏ của Railway.',
        },
        {
          en: 'Enabled dynamic Vercel subdomain patterns in CORS config so preview deployments work seamlessly with the Railway API.',
          vi: 'Cấu hình CORS hỗ trợ subdomain Vercel để các bản preview và production trên Vercel kết nối API Railway ổn định.',
        },
      ],
      challengesAndSolutions: [
        {
          challenge: {
            en: 'Railway container restarts under default JVM heap allocation and CORS blocks from Vercel preview URLs.',
            vi: 'Container Railway bị restart do JVM chiếm RAM mặc định quá lớn và lỗi CORS khi frontend chạy trên các URL Vercel.',
          },
          solution: {
            en: 'Tuned Dockerfile JVM memory flags, bounded Tomcat/Hikari pools in `application.yml`, and configured Vercel origin rules in CORS.',
            vi: 'Tinh chỉnh cờ JVM trong Dockerfile, giới hạn pool kết nối trong `application.yml` và mở CORS cho các origin Vercel.',
          },
        },
      ],
    },
  },
  {
    slug: 'travel-guide',
    name: 'Travel Guide — AWS Serverless Platform',
    tagline: {
      en: 'Event-driven AWS Serverless travel platform built during the 12-week AWS First Cloud Journey OJT program.',
      vi: 'Nền tảng chia sẻ hành trình du lịch chạy trên kiến trúc AWS Serverless xây dựng trong kỳ OJT 12 tuần tại AWS FCJ.',
    },
    shortDescription: {
      en: 'A serverless travel article and photo discovery app using AWS SAM, Lambda, DynamoDB, Cognito, SQS/SNS, and Amazon Rekognition.',
      vi: 'Ứng dụng web chia sẻ bài viết du lịch và nhận diện ảnh tự động bằng AWS SAM, Lambda, DynamoDB, Cognito, SQS/SNS và Amazon Rekognition.',
    },
    categoryLabel: {
      en: 'Custom Full-stack & Cloud Architecture',
      vi: 'Ứng dụng Full-stack & Kiến trúc Cloud',
    },
    serviceCategories: ['custom-fullstack'],
    roleLabel: {
      en: 'Cloud Intern — AWS First Cloud Journey OJT (Team Project)',
      vi: 'Cloud Intern — Chương trình OJT AWS FCJ (Dự án nhóm)',
    },
    ownershipType: 'team',
    period: '09/2025 – 12/2025',
    screenshot: '/screenshots/travel-guide-landing.png',
    secondaryScreenshot: '/screenshots/travel-guide-trending.png',
    screenshotCaption: {
      en: 'Travel Journal / Guide React frontend: live Landing Page UI (top) and AWS Rekognition AI Trending Tags screen (secondary).',
      vi: 'Giao diện React thật của Travel Journal / Guide: trang Landing Page chính (ảnh trên) và màn hình Trending Tags AI gắn nhãn tự động bằng AWS Rekognition (ảnh phụ).',
    },
    mainFeatures: [
      {
        en: 'Event-driven serverless image pipeline (Upload -> S3 -> SQS -> Lambda + Rekognition -> DynamoDB)',
        vi: 'Luồng xử lý ảnh bất đồng bộ (Upload -> S3 -> SQS -> Lambda + Rekognition -> DynamoDB)',
      },
      {
        en: 'My contributions: Amazon Rekognition integration, 4-image upload validation, CORS fixes, and search/profile APIs',
        vi: 'Phần trực tiếp triển khai: tích hợp Amazon Rekognition, validate upload 4 ảnh, xử lý CORS và chức năng search/profile',
      },
      {
        en: 'Full 12-week technical worklog, architecture proposal, and self-evaluation documented with Hugo',
        vi: 'Tài liệu hóa đầy đủ nhật ký 12 tuần, proposal kiến trúc và báo cáo thực tập trên Hugo',
      },
    ],
    techStack: [
      'AWS SAM',
      'AWS Lambda (Python)',
      'API Gateway',
      'DynamoDB (GSI)',
      'Amazon S3 & CloudFront',
      'Amazon Cognito',
      'Amazon Rekognition',
      'Amazon SQS / SNS',
      'React',
    ],
    githubRepos: [
      { label: { en: 'Project Repo (travel-guide)', vi: 'Mã nguồn Dự án (travel-guide)' }, url: 'https://github.com/iamhieunguyen/travel-guide' },
      { label: { en: 'Worklog Repo (FCJ_WORKLOG)', vi: 'Repo Báo cáo (FCJ_WORKLOG)' }, url: 'https://github.com/it-lowtech2704/FCJ_WORKLOG' },
    ],
    liveDemoUrl: 'https://it-lowtech2704.github.io/FCJ_WORKLOG/',
    liveDemoStatusNote: {
      en: 'Live link opens the 12-week FCJ OJT documentation & architecture proposal site on GitHub Pages.',
      vi: 'Link live mở trang tài liệu Proposal & Báo cáo thực tập 12 tuần trên GitHub Pages.',
    },
    caseStudy: {
      businessProblem: {
        en: 'Travelers wanted a lightweight platform to organize trip stories with location tags and automatic photo categorization without paying for idle 24/7 EC2 servers.',
        vi: 'Người dùng cần nền tảng lưu giữ bài viết du lịch kèm vị trí và gắn thẻ ảnh tự động mà không tốn chi phí duy trì server EC2 chạy 24/7 khi ít truy cập.',
      },
      targetUsers: {
        en: 'Travelers publishing photo journals, readers discovering destinations by tag/location, and content moderators.',
        vi: 'Người dùng đăng nhật ký hành trình, độc giả tìm địa điểm theo tag/vị trí và quản trị viên kiểm duyệt nội dung.',
      },
      solutionOverview: {
        en: 'Designed a pay-per-use AWS Serverless platform managed via AWS SAM, connecting a React frontend to Cognito auth, API Gateway, Lambda functions, DynamoDB, S3/CloudFront, and SQS-backed Amazon Rekognition processing.',
        vi: 'Thiết kế hệ thống AWS Serverless tối ưu chi phí theo lượt gọi bằng AWS SAM, kết nối React với Cognito, API Gateway, Lambda, DynamoDB, S3/CloudFront và luồng Amazon Rekognition qua SQS.',
      },
      implementedFunctionality: [
        {
          en: 'Team serverless stack: Cognito auth, DynamoDB tables with GSIs, S3 + CloudFront media delivery, SQS async queue, and SNS notifications',
          vi: 'Hạ tầng serverless nhóm: xác thực Cognito, bảng DynamoDB tối ưu GSI, phân phối ảnh S3 + CloudFront, hàng đợi SQS và thông báo SNS',
        },
        {
          en: 'My direct contributions: Amazon Rekognition labeling/image-processing updates, 4-image upload validation, API Gateway CORS bug fixes, tag-merged search, user profile/bio updates, and favorites count',
          vi: 'Phần tôi trực tiếp code: cập nhật xử lý ảnh Rekognition, validate upload tối đa 4 ảnh, sửa lỗi CORS API Gateway, gộp tag tìm kiếm, cập nhật hồ sơ/bio và đếm lượt yêu thích',
        },
      ],
      proposedFutureImprovements: [
        {
          en: 'Add automated CloudWatch dashboards and budget alarms for production scaling.',
          vi: 'Bổ sung dashboard CloudWatch và cảnh báo chi phí tự động khi mở rộng người dùng.',
        },
      ],
      frontendImplementation: {
        en: 'React SPA structured into pages, services, context, and hooks; contributed multi-image upload validation (up to 4 images), search bug fixes, favorite toggles, and profile/bio views.',
        vi: 'React SPA phân tách pages/services/context/hooks; đóng góp phần validate upload tối đa 4 ảnh, sửa lỗi search, nút yêu thích và trang hồ sơ người dùng.',
      },
      backendImplementation: {
        en: 'AWS SAM template orchestrating Python Lambda functions behind API Gateway, integrating Amazon Rekognition for scene/label detection and content moderation.',
        vi: 'AWS SAM điều phối các hàm Lambda Python sau API Gateway, tích hợp Amazon Rekognition tự động gắn nhãn cảnh quan và kiểm duyệt ảnh.',
      },
      databaseDesign: {
        en: 'NoSQL DynamoDB design using Global Secondary Indexes (GSIs) for article lookup, tag discovery, and user favorites.',
        vi: 'Thiết kế NoSQL trên Amazon DynamoDB kết hợp Global Secondary Index (GSI) để truy vấn bài viết, tag và danh sách yêu thích.',
      },
      architecture: {
        en: 'Event-driven AWS Serverless architecture: React (CloudFront) -> API Gateway -> Lambda -> DynamoDB / S3, with async S3 -> SQS -> Rekognition Lambda -> SNS notification pipeline.',
        vi: 'Kiến trúc Serverless hướng sự kiện: React (CloudFront) -> API Gateway -> Lambda -> DynamoDB / S3, tách luồng xử lý ảnh nặng qua S3 -> SQS -> Lambda Rekognition -> SNS.',
      },
      technicalDecisions: [
        {
          en: 'Decoupled Amazon Rekognition image analysis into an SQS-triggered Lambda pipeline so article creation remains fast for users.',
          vi: 'Tách bước phân tích ảnh Amazon Rekognition sang luồng bất đồng bộ qua SQS để API tạo bài viết phản hồi nhanh cho người dùng.',
        },
      ],
      challengesAndSolutions: [
        {
          challenge: {
            en: 'Persistent CORS errors across API Gateway endpoints and inconsistent tag search matching during frontend integration.',
            vi: 'Lỗi CORS phát sinh liên tục trên API Gateway và lỗi lệch tag khi tìm kiếm bài viết lúc ghép Frontend–Backend.',
          },
          solution: {
            en: 'Standardized CORS preflight headers across API Gateway / SAM stacks and unified tag merging logic in search queries.',
            vi: 'Chuẩn hóa cấu hình CORS header trên AWS SAM / API Gateway và sửa logic gộp tag trong chức năng tìm kiếm.',
          },
        },
      ],
    },
  },
];
