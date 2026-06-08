import {
  BookOpen,
  Briefcase,
  Clapperboard,
  Code2,
  Combine,
  Globe2,
  LineChart,
  Megaphone,
  Palette,
  Table2,
  TrendingUp,
  Youtube,
  type LucideIcon,
} from "lucide-react";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  courseCount: number;
  color: string;
}

export const categories: Category[] = [
  {
    id: "combo",
    name: "Combo khóa học",
    slug: "combo-khoa-hoc",
    description: "Gói khóa học tiết kiệm, lộ trình hoàn chỉnh",
    icon: Combine,
    courseCount: 24,
    color: "from-violet-500/10 to-indigo-500/10",
  },
  {
    id: "youtube",
    name: "Youtube",
    slug: "youtube",
    description: "Phát triển kênh, kiếm tiền từ nội dung video",
    icon: Youtube,
    courseCount: 38,
    color: "from-red-500/10 to-orange-500/10",
  },
  {
    id: "cntt",
    name: "Công nghệ thông tin",
    slug: "cong-nghe-thong-tin",
    description: "Lập trình, phần mềm và hạ tầng công nghệ",
    icon: Code2,
    courseCount: 56,
    color: "from-blue-500/10 to-cyan-500/10",
  },
  {
    id: "mmo",
    name: "MMO",
    slug: "mmo",
    description: "Kiếm tiền online và mô hình thu nhập thụ động",
    icon: TrendingUp,
    courseCount: 42,
    color: "from-emerald-500/10 to-teal-500/10",
  },
  {
    id: "ngoai-ngu",
    name: "Ngoại ngữ",
    slug: "ngoai-ngu",
    description: "Tiếng Anh, tiếng Trung và kỹ năng giao tiếp",
    icon: Globe2,
    courseCount: 31,
    color: "from-sky-500/10 to-blue-500/10",
  },
  {
    id: "thiet-ke",
    name: "Thiết kế đồ họa",
    slug: "thiet-ke-do-hoa",
    description: "UI/UX, Photoshop, Figma và thương hiệu",
    icon: Palette,
    courseCount: 45,
    color: "from-pink-500/10 to-rose-500/10",
  },
  {
    id: "marketing",
    name: "Marketing",
    slug: "marketing",
    description: "Quảng cáo, SEO, content và tăng trưởng",
    icon: Megaphone,
    courseCount: 52,
    color: "from-amber-500/10 to-yellow-500/10",
  },
  {
    id: "dau-tu",
    name: "Đầu tư",
    slug: "dau-tu",
    description: "Chứng khoán, crypto và tài chính cá nhân",
    icon: LineChart,
    courseCount: 28,
    color: "from-green-500/10 to-emerald-500/10",
  },
  {
    id: "tin-hoc",
    name: "Tin học văn phòng",
    slug: "tin-hoc-van-phong",
    description: "Excel, Word, PowerPoint nâng cao",
    icon: Table2,
    courseCount: 34,
    color: "from-slate-500/10 to-gray-500/10",
  },
  {
    id: "dung-phim",
    name: "Dựng phim",
    slug: "dung-phim",
    description: "Premiere, CapCut và kể chuyện bằng video",
    icon: Clapperboard,
    courseCount: 29,
    color: "from-purple-500/10 to-violet-500/10",
  },
  {
    id: "kinh-doanh",
    name: "Kinh doanh",
    slug: "kinh-doanh",
    description: "Khởi nghiệp, quản trị và bán hàng",
    icon: Briefcase,
    courseCount: 47,
    color: "from-orange-500/10 to-amber-500/10",
  },
  {
    id: "tiktok",
    name: "TikTok",
    slug: "tiktok",
    description: "Content viral, livestream và TikTok Shop",
    icon: BookOpen,
    courseCount: 36,
    color: "from-fuchsia-500/10 to-pink-500/10",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
