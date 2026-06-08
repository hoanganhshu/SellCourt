export type CourseLevel = "co-ban" | "trung-cap" | "nang-cao";

export interface Instructor {
  name: string;
  slug: string;
  title: string;
  avatar: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  categorySlug: string;
  instructor: Instructor;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  lessonCount: number;
  duration: string;
  level: CourseLevel;
  thumbnail: string;
  tags: string[];
  featured?: boolean;
  bestseller?: boolean;
  isNew?: boolean;
  outcomes: string[];
}

export const levelLabels: Record<CourseLevel, string> = {
  "co-ban": "Cơ bản",
  "trung-cap": "Trung cấp",
  "nang-cao": "Nâng cao",
};

export const courses: Course[] = [
  {
    id: "1",
    slug: "tiktok-viral-2025",
    title: "TikTok Viral Masterclass 2025",
    description:
      "Hệ thống sáng tạo nội dung TikTok có chiến lược — từ ý tưởng đến chuyển đổi doanh thu. Không còn đăng bài ngẫu hứng.",
    shortDescription: "Xây dựng kênh TikTok bền vững với framework đã được kiểm chứng.",
    categorySlug: "tiktok",
    instructor: {
      name: "Minh Anh",
      slug: "minh-anh",
      title: "Content Strategist",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    price: 890_000,
    originalPrice: 1_490_000,
    rating: 4.9,
    reviewCount: 328,
    studentCount: 4200,
    lessonCount: 48,
    duration: "12 giờ",
    level: "co-ban",
    thumbnail: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=450&fit=crop",
    tags: ["TikTok", "Content", "Viral"],
    featured: true,
    bestseller: true,
    outcomes: [
      "Xây dựng content calendar 30 ngày",
      "Tối ưu hook trong 3 giây đầu",
      "Monetize qua TikTok Shop",
    ],
  },
  {
    id: "2",
    slug: "fullstack-nextjs",
    title: "Full-Stack với Next.js & TypeScript",
    description:
      "Xây dựng ứng dụng production-ready với Next.js App Router, Prisma, và triển khai trên Vercel.",
    shortDescription: "Từ zero đến deploy — stack hiện đại cho developer.",
    categorySlug: "cong-nghe-thong-tin",
    instructor: {
      name: "Tuấn Kiệt",
      slug: "tuan-kiet",
      title: "Senior Engineer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    price: 1_290_000,
    originalPrice: 1_990_000,
    rating: 4.8,
    reviewCount: 512,
    studentCount: 6800,
    lessonCount: 86,
    duration: "24 giờ",
    level: "trung-cap",
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=450&fit=crop",
    tags: ["Next.js", "TypeScript", "Full-stack"],
    featured: true,
    outcomes: [
      "Thiết kế API với Route Handlers",
      "Authentication với NextAuth",
      "CI/CD và monitoring",
    ],
  },
  {
    id: "3",
    slug: "figma-ui-system",
    title: "Thiết kế UI System với Figma",
    description:
      "Xây dựng design system chuyên nghiệp — components, tokens, và handoff cho developer.",
    shortDescription: "Design system như các sản phẩm hàng đầu thế giới.",
    categorySlug: "thiet-ke-do-hoa",
    instructor: {
      name: "Lan Phương",
      slug: "lan-phuong",
      title: "Product Designer",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    price: 990_000,
    rating: 4.9,
    reviewCount: 267,
    studentCount: 3100,
    lessonCount: 52,
    duration: "14 giờ",
    level: "trung-cap",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop",
    tags: ["Figma", "UI", "Design System"],
    bestseller: true,
    outcomes: [
      "Tạo component library hoàn chỉnh",
      "Auto Layout nâng cao",
      "Dev handoff chuẩn",
    ],
  },
  {
    id: "4",
    slug: "performance-marketing",
    title: "Performance Marketing 360°",
    description:
      "Facebook Ads, Google Ads và analytics — đo lường ROI chính xác cho mọi chiến dịch.",
    shortDescription: "Marketing hiệu suất với framework đo lường rõ ràng.",
    categorySlug: "marketing",
    instructor: {
      name: "Hoàng Long",
      slug: "hoang-long",
      title: "Growth Lead",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
    price: 1_190_000,
    originalPrice: 1_690_000,
    rating: 4.7,
    reviewCount: 445,
    studentCount: 5500,
    lessonCount: 64,
    duration: "18 giờ",
    level: "trung-cap",
    thumbnail: "https://images.unsplash.com/photo-1557838923-2985c318be48?w=800&h=450&fit=crop",
    tags: ["Ads", "ROI", "Analytics"],
    featured: true,
    outcomes: [
      "Setup tracking end-to-end",
      "Tối ưu CPA/CPL",
      "Scale campaign an toàn",
    ],
  },
  {
    id: "5",
    slug: "excel-power-user",
    title: "Excel Power User — Từ Cơ Bản Đến Pro",
    description:
      "Pivot tables, Power Query, macros và dashboard — biến Excel thành công cụ phân tích mạnh mẽ.",
    shortDescription: "Làm chủ Excel cho công việc văn phòng hiện đại.",
    categorySlug: "tin-hoc-van-phong",
    instructor: {
      name: "Thu Hà",
      slug: "thu-ha",
      title: "Data Analyst",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    },
    price: 590_000,
    rating: 4.8,
    reviewCount: 892,
    studentCount: 12_400,
    lessonCount: 42,
    duration: "10 giờ",
    level: "co-ban",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop",
    tags: ["Excel", "Dashboard", "Phân tích"],
    bestseller: true,
    outcomes: [
      "Xây dashboard tự động",
      "Power Query cho ETL",
      "VBA cơ bản",
    ],
  },
  {
    id: "6",
    slug: "youtube-monetization",
    title: "Kiếm Tiền Từ YouTube — Hệ Thống Bền Vững",
    description:
      "Xây kênh YouTube có thu nhập ổn định — SEO, thumbnail, retention và đa nguồn thu.",
    shortDescription: "Blueprint cho creator muốn sống bằng YouTube.",
    categorySlug: "youtube",
    instructor: {
      name: "Đức Thành",
      slug: "duc-thanh",
      title: "YouTube Creator",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    },
    price: 1_090_000,
    originalPrice: 1_590_000,
    rating: 4.8,
    reviewCount: 356,
    studentCount: 4800,
    lessonCount: 58,
    duration: "16 giờ",
    level: "co-ban",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=450&fit=crop",
    tags: ["YouTube", "SEO", "Monetization"],
    isNew: true,
    outcomes: [
      "Nghiên cứu niche có lợi nhuận",
      "Tối ưu CTR & retention",
      "Đa dạng hóa thu nhập",
    ],
  },
  {
    id: "7",
    slug: "dau-tu-chung-khoan",
    title: "Đầu Tư Chứng Khoán Có Hệ Thống",
    description:
      "Phân tích cơ bản, quản trị rủi ro và xây dựng danh mục dài hạn cho nhà đầu tư cá nhân.",
    shortDescription: "Đầu tư chứng khoán với tư duy chuyên nghiệp.",
    categorySlug: "dau-tu",
    instructor: {
      name: "Quốc Bảo",
      slug: "quoc-bao",
      title: "CFA, Investment Advisor",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    },
    price: 1_490_000,
    rating: 4.9,
    reviewCount: 198,
    studentCount: 2400,
    lessonCount: 44,
    duration: "12 giờ",
    level: "trung-cap",
    thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=450&fit=crop",
    tags: ["Chứng khoán", "Đầu tư", "Tài chính"],
    outcomes: [
      "Đọc hiểu BCTC",
      "Định giá doanh nghiệp",
      "Quản trị danh mục",
    ],
  },
  {
    id: "8",
    slug: "capcut-cinematic",
    title: "Dựng Phim Cinematic với CapCut Pro",
    description:
      "Kể chuyện bằng video — color grading, sound design và workflow chuyên nghiệp trên CapCut.",
    shortDescription: "Video editing chất lượng cao, không cần Premiere.",
    categorySlug: "dung-phim",
    instructor: {
      name: "Văn Hùng",
      slug: "van-hung",
      title: "Video Director",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    },
    price: 790_000,
    rating: 4.7,
    reviewCount: 234,
    studentCount: 3600,
    lessonCount: 38,
    duration: "9 giờ",
    level: "co-ban",
    thumbnail: "https://images.unsplash.com/photo-1492115895217-aede5042c8d6?w=800&h=450&fit=crop",
    tags: ["CapCut", "Video", "Editing"],
    isNew: true,
    outcomes: [
      "Color grading cơ bản",
      "Sound design",
      "Export chuẩn social",
    ],
  },
];

export interface Combo {
  id: string;
  slug: string;
  title: string;
  description: string;
  courseIds: string[];
  price: number;
  originalPrice: number;
  thumbnail: string;
}

export const combos: Combo[] = [
  {
    id: "c1",
    slug: "bo-tiktok-marketing",
    title: "Combo TikTok + Marketing",
    description: "Kết hợp content viral và quảng cáo hiệu suất — tăng trưởng toàn diện.",
    courseIds: ["1", "4"],
    price: 1_690_000,
    originalPrice: 2_080_000,
    thumbnail: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=450&fit=crop",
  },
  {
    id: "c2",
    slug: "bo-creator-fullstack",
    title: "Combo Creator Full-Stack",
    description: "Từ thiết kế đến code — xây sản phẩm số hoàn chỉnh.",
    courseIds: ["2", "3"],
    price: 1_990_000,
    originalPrice: 2_280_000,
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=450&fit=crop",
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getCoursesByCategory(categorySlug: string): Course[] {
  return courses.filter((c) => c.categorySlug === categorySlug);
}

export function getFeaturedCourses(): Course[] {
  return courses.filter((c) => c.featured);
}

export function getBestsellerCourses(): Course[] {
  return courses.filter((c) => c.bestseller);
}

export function getComboBySlug(slug: string): Combo | undefined {
  return combos.find((c) => c.slug === slug);
}

export function getComboCourses(combo: Combo): Course[] {
  return combo.courseIds
    .map((id) => courses.find((c) => c.id === id))
    .filter((c): c is Course => c !== undefined);
}
