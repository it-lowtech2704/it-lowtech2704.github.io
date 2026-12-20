import type { ServiceItem } from '../types/portfolio';

export const servicesData: ServiceItem[] = [
  {
    id: 'business-apps',
    code: '01',
    name: {
      en: 'Business Web Applications',
      vi: 'Ứng dụng Web Quản lý Doanh nghiệp',
    },
    shortDescription: {
      en: 'Internal and multi-role web systems that replace messy spreadsheets with structured workflows, dashboards, and exportable reports.',
      vi: 'Hệ thống quản lý nội bộ và đa vai trò giúp thay thế bảng tính rời rạc bằng quy trình rõ ràng, dashboard trực quan và báo cáo đối soát.',
    },
    businessProblems: [
      {
        en: 'Orders, customer records, and financial reconciliations scattered across manual Excel sheets.',
        vi: 'Đơn hàng, giao dịch và thông tin khách hàng phân tán trên nhiều file Excel rời rạc, khó đối soát.',
      },
      {
        en: 'Lack of role-scoped dashboards so managers or staff see too much or too little data.',
        vi: 'Thiếu phân quyền theo khu vực hoặc chi nhánh khiến nhân viên và quản trị viên khó kiểm soát dữ liệu.',
      },
      {
        en: 'Slow manual reporting when filtering transactions across multiple statuses and payment channels.',
        vi: 'Tốn thời gian tổng hợp doanh thu và lọc giao dịch theo nhiều trạng thái, phương thức thanh toán.',
      },
    ],
    useCases: [
      {
        en: 'Order & delivery allocation management portals',
        vi: 'Hệ thống quản lý đơn hàng và điều phối giao nhận',
      },
      {
        en: 'Transaction, wallet settlement & voucher management systems',
        vi: 'Hệ thống quản lý giao dịch, ví đối soát và voucher',
      },
      {
        en: 'Admin analytics dashboards with Excel / PDF export',
        vi: 'Admin Dashboard thống kê doanh thu và xuất file Excel / PDF',
      },
    ],
    technologies: [
      'React / TypeScript',
      'TanStack Query',
      'Java Spring Boot',
      'JPA / Hibernate',
      'SQL Server / MySQL',
      'Recharts / ApexCharts',
      'Excel / PDF Export',
    ],
    relatedProjectSlugs: ['capnong', 'pet-eye'],
    ctaLabel: {
      en: 'Explore My Services',
      vi: 'Explore My Services',
    },
  },
  {
    id: 'website-dev',
    code: '02',
    name: {
      en: 'Website Development',
      vi: 'Phát triển Website Doanh nghiệp & Sản phẩm',
    },
    shortDescription: {
      en: 'Fast, responsive websites tailored to showcase products, tell a clear brand story, and convert visitors into direct inquiries or orders.',
      vi: 'Website tốc độ cao, tương thích đa thiết bị giúp giới thiệu sản phẩm, truyền tải câu chuyện thương hiệu và chuyển đổi khách truy cập thành liên hệ/đơn hàng.',
    },
    businessProblems: [
      {
        en: 'Businesses relying solely on social media posts with no structured product catalog or brand credibility.',
        vi: 'Cửa hàng/doanh nghiệp chỉ bán qua mạng xã hội, thiếu trang web chính thức để tra cứu danh mục sản phẩm.',
      },
      {
        en: 'Slow, cluttered templates that fail to highlight flagship products on mobile devices.',
        vi: 'Giao diện mẫu nặng nề, thiếu điểm nhấn sản phẩm chủ lực và trải nghiệm kém trên điện thoại.',
      },
      {
        en: 'Friction between browsing a product and contacting the seller via phone, Zalo, or inquiry form.',
        vi: 'Khách hàng khó liên hệ đặt hàng nhanh ngay khi đang xem sản phẩm cụ thể.',
      },
    ],
    useCases: [
      {
        en: 'Brand & product showcase websites with seasonal catalogs',
        vi: 'Website giới thiệu thương hiệu và danh mục sản phẩm theo mùa',
      },
      {
        en: 'High-clarity product landing pages & e-commerce storefronts',
        vi: 'Landing page giới thiệu dòng sản phẩm và storefront bán hàng',
      },
      {
        en: 'Websites paired with light admin tools or direct messaging CTAs',
        vi: 'Website tích hợp đặt hàng nhanh, Zalo/hotline hoặc form liên hệ',
      },
    ],
    technologies: [
      'React 19',
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS v4',
      'Vite',
      'Three.js',
      'Vercel & Cloudflare',
    ],
    relatedProjectSlugs: ['hai-san-co-tien', 'palma-organics'],
    ctaLabel: {
      en: 'Explore My Services',
      vi: 'Explore My Services',
    },
  },
  {
    id: 'custom-fullstack',
    code: '03',
    name: {
      en: 'Custom Full-stack Applications',
      vi: 'Ứng dụng Web Full-stack Theo Yêu Cầu',
    },
    shortDescription: {
      en: 'End-to-end web applications engineered around custom business rules, multi-role access control, real-time updates, and third-party APIs.',
      vi: 'Ứng dụng web tùy biến theo nghiệp vụ riêng, xử lý phân quyền đa vai trò, cập nhật thời gian thực và tích hợp thanh toán / bản đồ / AI.',
    },
    businessProblems: [
      {
        en: 'Off-the-shelf SaaS tools cannot handle custom multi-party workflows (customers, providers, couriers, regional admins).',
        vi: 'Phần mềm đóng gói sẵn không đáp ứng được quy trình riêng giữa nhiều bên (khách hàng, nhà cung cấp, shipper, quản trị vùng).',
      },
      {
        en: 'Concurrent requests causing cart/booking conflicts or unguarded API endpoints.',
        vi: 'Xung đột dữ liệu khi nhiều người thao tác đồng thời hoặc lỗ hổng phân quyền giữa các vai trò.',
      },
      {
        en: 'Need to connect external payment gateways, cloud storage, maps, AI moderation, or real-time chat.',
        vi: 'Cần tích hợp cổng thanh toán QR, lưu trữ đám mây, kiểm duyệt/tìm kiếm AI hoặc chat thời gian thực.',
      },
    ],
    useCases: [
      {
        en: 'Service booking & customer-provider marketplaces',
        vi: 'Nền tảng đặt lịch dịch vụ và kết nối khách hàng — nhà cung cấp',
      },
      {
        en: 'Multi-role applications with JWT auth & scoped permissions',
        vi: 'Ứng dụng đa vai trò bảo mật JWT và kiểm soát phạm vi truy cập',
      },
      {
        en: 'Real-time WebSocket/STOMP portals & AWS Serverless pipelines',
        vi: 'Hệ thống WebSocket/STOMP thời gian thực & kiến trúc AWS Serverless',
      },
    ],
    technologies: [
      'Java Spring Boot',
      'Spring Security (JWT)',
      'WebSocket / STOMP',
      'React / Next.js',
      'AWS Lambda / DynamoDB',
      'Docker & CI/CD',
      'Railway / Cloudflare',
    ],
    relatedProjectSlugs: ['capnong', 'pet-eye', 'sba301', 'travel-guide'],
    ctaLabel: {
      en: 'Explore My Services',
      vi: 'Explore My Services',
    },
  },
];
