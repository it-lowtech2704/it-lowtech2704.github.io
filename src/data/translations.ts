import type { Lang } from '../types/portfolio';

export const uiText = {
  nav: {
    about: { en: 'About', vi: 'Giới thiệu' },
    services: { en: 'Services', vi: 'Dịch vụ' },
    projects: { en: 'Projects', vi: 'Dự án' },
    skills: { en: 'Skills', vi: 'Kỹ năng' },
    process: { en: 'Process', vi: 'Quy trình' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
  },
  hero: {
    badge: {
      en: 'Full-stack Developer — Websites & Custom Web Applications',
      vi: 'Full-stack Developer — Website & Ứng dụng Web Theo Yêu Cầu',
    },
    headline: {
      en: 'I build websites and web applications that solve real business problems.',
      vi: 'Tôi xây dựng website và ứng dụng web giải quyết các bài toán vận hành thực tế.',
    },
    subheadline: {
      en: "I'm Châu Gia Kiệt — a Full-stack Developer in Ho Chi Minh City (FPT University SE & AWS FCJ OJT alumni). I design and build business management systems, product showcase websites, and custom multi-role web platforms using React, TypeScript, Next.js, Java Spring Boot, and Cloud infrastructure.",
      vi: 'Tôi là Châu Gia Kiệt — Full-stack Developer tại TP. Hồ Chí Minh (Kỹ thuật Phần mềm ĐH FPT & cựu thực tập sinh AWS FCJ OJT). Tôi thiết kế và phát triển hệ thống quản lý vận hành, website giới thiệu sản phẩm và ứng dụng web đa vai trò với React, TypeScript, Next.js, Java Spring Boot và Cloud.',
    },
    primaryCta: {
      en: "Let's Build Something Together",
      vi: "Let's Build Something Together",
    },
    secondaryCta: {
      en: 'Explore My Services',
      vi: 'Explore My Services',
    },
    contactLine: {
      en: 'Direct contact: chaukiet2704@gmail.com · +84 836 769 459 · Ho Chi Minh City, Vietnam',
      vi: 'Liên hệ trực tiếp: chaukiet2704@gmail.com · +84 836 769 459 · TP. Hồ Chí Minh',
    },
    highlights: [
      {
        label: { en: 'Websites & Showcases', vi: 'Website & Giới thiệu sản phẩm' },
        value: { en: 'React / Next.js / Tailwind', vi: 'React / Next.js / Tailwind' },
      },
      {
        label: { en: 'Business & Custom Apps', vi: 'Hệ thống & Web App đa vai trò' },
        value: { en: 'Spring Boot / Node / SQL / AWS', vi: 'Spring Boot / Node / SQL / AWS' },
      },
      {
        label: { en: 'Cloud & Deployment', vi: 'Triển khai & Vận hành' },
        value: { en: 'Docker / Vercel / Railway / Cloudflare', vi: 'Docker / Vercel / Railway / Cloudflare' },
      },
    ],
  },
  about: {
    eyebrow: { en: '01 / ABOUT ME', vi: '01 / GIỚI THIỆU' },
    title: {
      en: 'Practical engineering across websites, business tools, and full-stack platforms',
      vi: 'Phát triển thực chiến từ website thương hiệu đến hệ thống full-stack đa vai trò',
    },
    paragraphs: [
      {
        en: 'I am a final-year Software Engineering student at FPT University (Ho Chi Minh City) who builds complete web solutions tailored to business workflows — from fast, responsive brand websites to database-driven management platforms.',
        vi: 'Tôi là sinh viên năm cuối ngành Kỹ thuật Phần mềm tại Đại học FPT (TP. HCM), tập trung xây dựng các giải pháp web hoàn chỉnh theo nhu cầu thực tế — từ website giới thiệu sản phẩm tối ưu trải nghiệm đến nền tảng quản lý nghiệp vụ có cơ sở dữ liệu.',
      },
      {
        en: 'Across multi-repository organization projects and solo website builds, I work across the full stack: UI/UX implementation in React, Next.js, and TypeScript; backend APIs, authentication, and payment/data logic in Java Spring Boot and Node.js; and cloud deployment with AWS Serverless, Docker, GitHub Actions, Railway, Vercel, and Cloudflare.',
        vi: 'Qua các dự án nhóm quy mô nhiều repository trong tổ chức và các website cá nhân tự triển khai, tôi trực tiếp đảm nhiệm toàn bộ quy trình: xây dựng giao diện React, Next.js, TypeScript; thiết kế API, phân quyền và xử lý dữ liệu bằng Java Spring Boot, Node.js; triển khai hạ tầng với AWS Serverless, Docker, GitHub Actions, Railway, Vercel và Cloudflare.',
      },
    ],
    credentialsTitle: {
      en: 'Verified Background & Training',
      vi: 'Nền tảng & Chứng chỉ đã xác thực',
    },
    credentials: [
      {
        title: {
          en: 'AWS First Cloud Journey (FCJ) OJT Program',
          vi: 'Chương trình Thực tập OJT AWS First Cloud Journey (FCJ)',
        },
        meta: {
          en: 'Amazon Web Services Vietnam · 12-week Serverless OJT (Ref: OJT265308)',
          vi: 'Amazon Web Services Vietnam · Chương trình OJT Serverless 12 tuần (Ref: OJT265308)',
        },
      },
      {
        title: {
          en: 'B.Sc. in Software Engineering — FPT University',
          vi: 'Kỹ thuật Phần mềm — Trường Đại học FPT',
        },
        meta: {
          en: 'Expected Graduation 2026 · Ho Chi Minh City',
          vi: 'Dự kiến tốt nghiệp 2026 · TP. Hồ Chí Minh',
        },
      },
      {
        title: {
          en: 'Java Backend Developer & Amazon Junior Software Developer',
          vi: 'Chứng chỉ Java Backend Developer & Amazon Junior Software Developer',
        },
        meta: {
          en: 'R2S Academy (87 hrs) & Coursera Professional Certificate',
          vi: 'R2S Academy (87 giờ) & Chứng chỉ chuyên môn Coursera',
        },
      },
    ],
    distinctionNote: {
      en: 'Transparency note: On this portfolio, multi-member organization systems (CapNong, PET_EYE, SBA301, Travel Guide) are clearly labeled as team/organization engineering work with my specific responsibilities, separate from my standalone websites (Hải Sản Cô Tiến, Palma Organics).',
      vi: 'Minh bạch thông tin: Trong portfolio này, các hệ thống làm theo nhóm/tổ chức (CapNong, PET_EYE, SBA301, Travel Guide) được ghi rõ vai trò và phần tôi trực tiếp đảm nhiệm, tách biệt với các website tôi tự thiết kế và triển khai độc lập (Hải Sản Cô Tiến, Palma Organics).',
    },
  },
  services: {
    eyebrow: { en: '02 / SERVICES', vi: '02 / DỊCH VỤ' },
    title: {
      en: 'Three ways I help individuals and businesses ship on the web',
      vi: 'Ba nhóm giải pháp web giúp cá nhân và doanh nghiệp vận hành hiệu quả',
    },
    subtitle: {
      en: 'Every service below maps directly to real software architectures and live websites I have built. Select a service to inspect related projects or discuss your requirements.',
      vi: 'Mỗi dịch vụ dưới đây đều gắn liền với kiến trúc thực tế và các sản phẩm đã triển khai. Chọn một nhóm dịch vụ để xem dự án minh họa hoặc trao đổi yêu cầu.',
    },
    labels: {
      problems: { en: 'Business Problems Addressed', vi: 'Bài toán doanh nghiệp giải quyết' },
      useCases: { en: 'Potential Use Cases', vi: 'Trường hợp ứng dụng' },
      tech: { en: 'Relevant Technologies', vi: 'Công nghệ sử dụng' },
      related: { en: 'Related Projects', vi: 'Dự án liên quan' },
      exploreBtn: { en: 'Explore My Services', vi: 'Explore My Services' },
      inquireBtn: { en: 'Discuss Requirements', vi: 'Trao đổi yêu cầu' },
    },
  },
  projects: {
    eyebrow: { en: '03 / FEATURED PROJECTS', vi: '03 / DỰ ÁN TIÊU BIỂU' },
    title: {
      en: 'Selected case studies across websites, dashboards, and full-stack platforms',
      vi: 'Các dự án tiêu biểu: từ website sản phẩm đến hệ thống full-stack',
    },
    subtitle: {
      en: 'Filter by service category or open any case study to inspect the business problem, architecture, database design, technical trade-offs, and real implementation.',
      vi: 'Lọc theo nhóm dịch vụ hoặc mở chi tiết từng Case Study để xem bài toán, kiến trúc, thiết kế CSDL, quyết định kỹ thuật và phạm vi thực tế đã triển khai.',
    },
    filters: {
      all: { en: 'All Projects (6)', vi: 'Tất cả (6)' },
      'business-apps': { en: 'Business Web Applications', vi: 'Ứng dụng Quản lý' },
      'website-dev': { en: 'Website Development', vi: 'Phát triển Website' },
      'custom-fullstack': { en: 'Custom Full-stack Apps', vi: 'Ứng dụng Full-stack' },
    },
    ownership: {
      team: { en: 'Organization / Team Project', vi: 'Dự án Tổ chức / Nhóm' },
      personal: { en: 'Personal Standalone Build', vi: 'Dự án Cá nhân Độc lập' },
    },
    viewCaseStudy: { en: 'View Case Study', vi: 'View Case Study' },
    liveDemo: { en: 'Live Demo', vi: 'Demo Live' },
    sourceCode: { en: 'GitHub', vi: 'GitHub' },
    noDemoLabel: { en: 'No Public Demo', vi: 'Chưa có Demo Public' },
  },
  caseStudy: {
    backToProjects: { en: 'Back to Portfolio', vi: 'Quay lại Portfolio' },
    ctaSimilar: { en: 'Have a Similar Project?', vi: 'Have a Similar Project?' },
    sections: {
      1: { en: '1. Business Problem', vi: '1. Bài toán nghiệp vụ' },
      2: { en: '2. Target Users', vi: '2. Người dùng mục tiêu' },
      3: { en: '3. Solution Overview', vi: '3. Tổng quan giải pháp' },
      4: { en: '4. Main Functionality (Implemented)', vi: '4. Chức năng chính (Đã triển khai)' },
      5: { en: '5. Frontend Implementation', vi: '5. Triển khai Frontend' },
      6: { en: '6. Backend Implementation', vi: '6. Triển khai Backend' },
      7: { en: '7. Database Design', vi: '7. Thiết kế Cơ sở dữ liệu' },
      8: { en: '8. System Architecture', vi: '8. Kiến trúc hệ thống' },
      9: { en: '9. Important Technical Decisions', vi: '9. Quyết định kỹ thuật quan trọng' },
      10: { en: '10. Challenges & Solutions', vi: '10. Thách thức & Cách giải quyết' },
      11: { en: '11. Future Improvements (Proposed Scope)', vi: '11. Hướng phát triển (Đề xuất mở rộng)' },
    },
    implementedBadge: { en: 'Implemented in Codebase', vi: 'Đã cài đặt trong mã nguồn' },
    proposedBadge: { en: 'Proposed / Not Yet Implemented', vi: 'Đề xuất mở rộng (Chưa triển khai)' },
    challengeLabel: { en: 'Challenge', vi: 'Thách thức' },
    solutionLabel: { en: 'Solution', vi: 'Giải pháp' },
  },
  skills: {
    eyebrow: { en: '04 / SKILLS & TECHNOLOGIES', vi: '04 / KỸ NĂNG & CÔNG NGHỆ' },
    title: {
      en: 'Tools and frameworks backed by shipped code',
      vi: 'Công nghệ thực chiến đã áp dụng trong các dự án thực tế',
    },
    groups: [
      {
        title: { en: 'Frontend & Web UI', vi: 'Frontend & Giao diện Web' },
        items: ['React 19', 'TypeScript', 'Next.js 16', 'JavaScript (ES2022+)', 'Tailwind CSS v4', 'Vite', 'TanStack Query', 'Zustand', 'React Hook Form + Zod', 'Three.js', 'Recharts / ApexCharts', 'React Native (Expo)', 'Flutter'],
      },
      {
        title: { en: 'Backend, APIs & Real-time', vi: 'Backend, API & Thời gian thực' },
        items: ['Java (17 / 21)', 'Spring Boot 3.5 / 4', 'Spring Security (JWT)', 'Spring Data JPA / Hibernate', 'RESTful APIs', 'WebSocket / STOMP', 'Node.js / Express', 'Socket.io', 'AWS Lambda (Python)', 'PayOS & SePay Webhooks'],
      },
      {
        title: { en: 'Databases & Migrations', vi: 'Cơ sở dữ liệu' },
        items: ['MySQL 8.0', 'Microsoft SQL Server', 'Amazon DynamoDB (GSI)', 'Supabase (PostgreSQL)', 'Flyway Migrations', 'JPQL & Pessimistic Locking'],
      },
      {
        title: { en: 'Cloud, AI & Deployment', vi: 'Cloud, AI & Triển khai' },
        items: ['AWS (SAM, API Gateway, S3, CloudFront, Cognito, SQS/SNS, Rekognition)', 'Docker & Compose', 'Caddy Reverse Proxy', 'GitHub Actions (CI/CD)', 'Railway', 'Vercel', 'Cloudflare (DNS/SSL)', 'Google Cloud Vision', 'Gemini AI API'],
      },
    ],
  },
  process: {
    eyebrow: { en: '05 / DEVELOPMENT PROCESS', vi: '05 / QUY TRÌNH LÀM VIỆC' },
    title: {
      en: 'How a project moves from idea to reliable deployment',
      vi: 'Quy trình triển khai rõ ràng từ bài toán đến sản phẩm chạy ổn định',
    },
    steps: [
      {
        num: '01',
        title: { en: 'Discovery & Requirements', vi: 'Khảo sát & Chốt yêu cầu' },
        desc: {
          en: 'Clarify business goals, user roles, core workflows, and constraints so scope stays realistic before writing code.',
          vi: 'Làm rõ mục tiêu kinh doanh, phân quyền người dùng, luồng nghiệp vụ và giới hạn kỹ thuật trước khi bắt đầu code.',
        },
      },
      {
        num: '02',
        title: { en: 'Architecture & Data Modeling', vi: 'Kiến trúc & Thiết kế dữ liệu' },
        desc: {
          en: 'Choose the right fit — lightweight static/Next.js site or Spring Boot + SQL full-stack app — and design clean schemas and API contracts.',
          vi: 'Chọn kiến trúc phù hợp — website tĩnh/Next.js gọn nhẹ hay hệ thống Spring Boot + SQL — và thiết kế schema, API contract rõ ràng.',
        },
      },
      {
        num: '03',
        title: { en: 'Iterative Full-stack Build', vi: 'Phát triển từng giai đoạn' },
        desc: {
          en: 'Ship features incrementally across frontend, backend, authentication, and integrations with frequent preview check-ins.',
          vi: 'Xây dựng từng module hoàn chỉnh từ UI, API, phân quyền đến tích hợp bên thứ ba, có bản xem trước theo từng mốc.',
        },
      },
      {
        num: '04',
        title: { en: 'Verification & Cloud Deploy', vi: 'Kiểm thử & Triển khai Cloud' },
        desc: {
          en: 'Verify TypeScript/backend builds, fix edge cases, configure CORS/SSL/DNS, and deploy via Vercel, Railway, Docker, or GitHub Pages.',
          vi: 'Kiểm tra build, xử lý các ca lỗi biên, cấu hình CORS/SSL/DNS và triển khai lên Vercel, Railway, Docker hoặc GitHub Pages.',
        },
      },
      {
        num: '05',
        title: { en: 'Handoff & Maintainability', vi: 'Bàn giao & Bảo trì' },
        desc: {
          en: 'Deliver clean source code, environment setup documentation, and maintainable structure so future updates stay straightforward.',
          vi: 'Bàn giao mã nguồn sạch, tài liệu cấu hình biến môi trường và cấu trúc dễ nâng cấp cho các giai đoạn sau.',
        },
      },
    ],
  },
  contact: {
    eyebrow: { en: '06 / CONTACT', vi: '06 / LIÊN HỆ' },
    title: { en: 'Start a Project With Me', vi: 'Start a Project With Me' },
    subtitle: {
      en: 'Need a business website, an internal management tool, or a custom web application? Share a brief overview of your requirements and I will respond with practical technical options.',
      vi: 'Bạn cần xây dựng website doanh nghiệp, công cụ quản lý nội bộ hay ứng dụng web theo yêu cầu riêng? Hãy mô tả ngắn gọn nhu cầu để tôi phản hồi phương án kỹ thuật phù hợp.',
    },
    form: {
      name: { en: 'Your Name *', vi: 'Họ và tên *' },
      namePh: { en: 'e.g. Minh Nguyen', vi: 'VD: Nguyễn Văn A' },
      email: { en: 'Email Address *', vi: 'Email liên hệ *' },
      emailPh: { en: 'you@company.com', vi: 'email@congty.com' },
      category: { en: 'Project Category *', vi: 'Nhóm dự án *' },
      categories: [
        { value: 'Business Web Applications', label: { en: 'Business Web Application (Dashboard / Management System)', vi: 'Ứng dụng Quản lý Doanh nghiệp (Dashboard / Order / CRM)' } },
        { value: 'Website Development', label: { en: 'Website Development (Business / Product Showcase / Landing)', vi: 'Phát triển Website (Giới thiệu công ty / Sản phẩm / Landing Page)' } },
        { value: 'Custom Full-stack Applications', label: { en: 'Custom Full-stack Application (Booking / Multi-role / API)', vi: 'Ứng dụng Full-stack Theo Yêu Cầu (Đặt lịch / Đa vai trò / API)' } },
        { value: 'Technical Collaboration / Role', label: { en: 'Full-stack / Backend Role Inquiry', vi: 'Trao đổi cơ hội tuyển dụng Full-stack / Backend' } },
      ],
      budget: { en: 'Estimated Budget (Optional)', vi: 'Ngân sách dự kiến (Không bắt buộc)' },
      budgetPh: { en: 'e.g. Under $500 / $500–$1,500 / Discuss later', vi: 'VD: Dưới 10tr / 10–30tr / Trao đổi sau' },
      timeline: { en: 'Desired Timeline (Optional)', vi: 'Thời gian mong muốn (Không bắt buộc)' },
      timelinePh: { en: 'e.g. 2–4 weeks / Flexible', vi: 'VD: 2–4 tuần / Linh hoạt' },
      description: { en: 'Project Description *', vi: 'Mô tả yêu cầu dự án *' },
      descriptionPh: {
        en: 'Briefly describe what you want to build, who will use it, and any key features or references...',
        vi: 'Mô tả ngắn gọn mục tiêu dự án, đối tượng sử dụng và các tính năng chính bạn mong muốn...',
      },
      submit: { en: 'Send Project Inquiry', vi: 'Gửi yêu cầu dự án' },
      sending: { en: 'Sending Inquiry...', vi: 'Đang gửi...' },
      mailtoBtn: { en: 'Open in Email App', vi: 'Mở bằng ứng dụng Email' },
      copyBtn: { en: 'Copy Brief', vi: 'Sao chép nội dung' },
      copiedBtn: { en: 'Copied!', vi: 'Đã sao chép!' },
      privacyNote: {
        en: 'Submitted directly via FormSubmit.co to chaukiet2704@gmail.com. No tracking scripts or unnecessary personal data are stored.',
        vi: 'Biểu mẫu gửi trực tiếp qua FormSubmit.co tới chaukiet2704@gmail.com. Không gắn script theo dõi và không thu thập thông tin cá nhân thừa.',
      },
      successMsg: {
        en: 'Inquiry sent! If this is the very first test submission, please check chaukiet2704@gmail.com if FormSubmit asks for activation, or use the Email App button as backup.',
        vi: 'Đã gửi yêu cầu thành công tới chaukiet2704@gmail.com! Bạn cũng có thể dùng nút "Mở bằng ứng dụng Email" nếu muốn gửi trực tiếp từ hộp thư của mình.',
      },
      errorMsg: {
        en: 'Direct form delivery could not complete (network or provider block). You can send immediately via "Open in Email App" or "Copy Brief" below.',
        vi: 'Không thể gửi qua FormSubmit lúc này (do mạng hoặc trình chặn). Bạn hãy bấm "Mở bằng ứng dụng Email" hoặc "Sao chép nội dung" ngay bên dưới để gửi cho tôi.',
      },
    },
  },
  footer: {
    builtBy: {
      en: 'Designed & built by Châu Gia Kiệt — Full-stack Developer (Ho Chi Minh City, Vietnam).',
      vi: 'Thiết kế & phát triển bởi Châu Gia Kiệt — Full-stack Developer (TP. Hồ Chí Minh).',
    },
  },
} as const;

export function pickText(text: { en: string; vi: string }, lang: Lang): string {
  return text[lang];
}
