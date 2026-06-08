# Information Architecture — Course Marketplace (WebSellCourt)

Derived from `DESIGN_GUIDE.md`. Defines sitemap, user flows, and page structures for a Vietnamese course marketplace.

**Product type:** Digital course marketplace (sell + learn online)  
**Primary language:** Vietnamese  
**Stack alignment:** shadcn/ui foundation, Dub landing rhythm, Magic UI accents, Tremor for dashboards

---

## 1. Domain Model (Conceptual)

```
Platform
├── Categories (12 fixed top-level)
│   └── Subcategories (optional, per category)
├── Courses (single product)
├── Combos (bundle of 2+ courses, cross-category allowed)
├── Instructors (seller profile)
├── Students (buyer + learner)
├── Orders & Payments
└── Learning progress (per enrollment)
```

### Category registry

| # | Category (VI) | Slug | Notes |
|---|---|---|---|
| 1 | Combo khóa học | `combo-khoa-hoc` | Bundles only; also surfaced on homepage |
| 2 | Youtube | `youtube` | YouTube growth, monetization, content |
| 3 | Công nghệ thông tin | `cong-nghe-thong-tin` | Dev, IT, software |
| 4 | MMO | `mmo` | Make money online |
| 5 | Ngoại ngữ | `ngoai-ngu` | English, Chinese, etc. |
| 6 | Thiết kế đồ họa | `thiet-ke-do-hoa` | Photoshop, Figma, branding |
| 7 | Marketing | `marketing` | Digital marketing, ads, SEO |
| 8 | Đầu tư | `dau-tu` | Stocks, crypto, finance |
| 9 | Tin học văn phòng | `tin-hoc-van-phong` | Excel, Word, office tools |
| 10 | Dựng phim | `dung-phim` | Premiere, CapCut, filmmaking |
| 11 | Kinh doanh | `kinh-doanh` | Business, startup, management |
| 12 | TikTok | `tiktok` | TikTok content, livestream, shop |

---

## 2. Sitemap

### 2.1 Visual overview

```
WebSellCourt
│
├── 🏠 Marketing (public)
│   ├── /                          Trang chủ
│   ├── /khoa-hoc                  Tất cả khóa học
│   ├── /combo                     Combo khóa học (featured)
│   ├── /danh-muc                  Danh mục (index)
│   │   ├── /danh-muc/combo-khoa-hoc
│   │   ├── /danh-muc/youtube
│   │   ├── /danh-muc/cong-nghe-thong-tin
│   │   ├── /danh-muc/mmo
│   │   ├── /danh-muc/ngoai-ngu
│   │   ├── /danh-muc/thiet-ke-do-hoa
│   │   ├── /danh-muc/marketing
│   │   ├── /danh-muc/dau-tu
│   │   ├── /danh-muc/tin-hoc-van-phong
│   │   ├── /danh-muc/dung-phim
│   │   ├── /danh-muc/kinh-doanh
│   │   └── /danh-muc/tiktok
│   ├── /khoa-hoc/[slug]           Chi tiết khóa học
│   ├── /combo/[slug]              Chi tiết combo
│   ├── /giang-vien                Danh sách giảng viên
│   ├── /giang-vien/[slug]         Hồ sơ giảng viên
│   ├── /tim-kiem                  Kết quả tìm kiếm
│   ├── /ve-chung-toi              Về chúng tôi
│   ├── /huong-dan                 Hướng dẫn mua & học
│   ├── /cau-hoi-thuong-gap        FAQ
│   ├── /lien-he                   Liên hệ
│   ├── /blog                      Bài viết / tin tức (optional)
│   └── /blog/[slug]               Bài viết chi tiết
│
├── 🔐 Auth
│   ├── /dang-nhap                 Đăng nhập
│   ├── /dang-ky                   Đăng ký
│   ├── /quen-mat-khau             Quên mật khẩu
│   └── /xac-thuc-email            Xác thực email
│
├── 🛒 Commerce
│   ├── /gio-hang                  Giỏ hàng
│   ├── /thanh-toan                Checkout
│   ├── /thanh-toan/thanh-cong     Đặt hàng thành công
│   └── /thanh-toan/that-bai       Thanh toán thất bại
│
├── 🎓 Học viên (authenticated)
│   └── /hoc-vien
│       ├── /hoc-vien              Dashboard tổng quan
│       ├── /hoc-vien/khoa-hoc     Khóa học của tôi
│       ├── /hoc-vien/khoa-hoc/[slug]/hoc   Trình học (player)
│       ├── /hoc-vien/tien-do      Tiến độ học tập
│       ├── /hoc-vien/chung-chi    Chứng chỉ (nếu có)
│       ├── /hoc-vien/don-hang     Lịch sử đơn hàng
│       ├── /hoc-vien/yeu-thich    Danh sách yêu thích
│       ├── /hoc-vien/cai-dat      Cài đặt tài khoản
│       └── /hoc-vien/ho-tro       Yêu cầu hỗ trợ
│
├── 👨‍🏫 Giảng viên (authenticated, role)
│   └── /giang-vien-portal
│       ├── /giang-vien-portal              Dashboard
│       ├── /giang-vien-portal/khoa-hoc     Quản lý khóa học
│       ├── /giang-vien-portal/khoa-hoc/tao Tạo khóa học
│       ├── /giang-vien-portal/khoa-hoc/[id]/chinh-sua
│       ├── /giang-vien-portal/combo        Quản lý combo
│       ├── /giang-vien-portal/doanh-thu    Doanh thu & thống kê
│       ├── /giang-vien-portal/hoc-vien     Học viên đăng ký
│       └── /giang-vien-portal/cai-dat      Cài đặt
│
├── ⚙️ Quản trị (admin)
│   └── /admin
│       ├── /admin                        Dashboard
│       ├── /admin/khoa-hoc               Duyệt / quản lý khóa
│       ├── /admin/danh-muc               Quản lý danh mục
│       ├── /admin/don-hang               Đơn hàng
│       ├── /admin/nguoi-dung             Người dùng
│       ├── /admin/giam-gia               Mã giảm giá
│       ├── /admin/noi-dung-trang         Banner, homepage
│       └── /admin/bao-cao                Báo cáo
│
└── 📄 Legal
    ├── /dieu-khoan-su-dung
    ├── /chinh-sach-bao-mat
    ├── /chinh-sach-hoan-tien
    └── /chinh-sach-cookie
```

### 2.2 Navigation hierarchy

#### Primary nav (desktop header)

| Item | Destination | Dropdown |
|---|---|---|
| Danh mục | `/danh-muc` | Mega menu: 12 categories (icon + label) |
| Combo | `/combo` | — |
| Khóa học | `/khoa-hoc` | Filters: Mới, Bán chạy, Miễn phí |
| Giảng viên | `/giang-vien` | — |
| Tìm kiếm | `/tim-kiem` | Inline search (overlay) |

#### Utility nav (header right)

| State | Items |
|---|---|
| Guest | Đăng nhập · Đăng ký · Giỏ hàng |
| Student | Học viên · Giỏ hàng · Avatar menu |
| Instructor | + Giảng viên portal link in avatar menu |

#### Footer columns

| Column | Links |
|---|---|
| Danh mục | Top 6 categories + "Xem tất cả" |
| Hỗ trợ | FAQ · Hướng dẫn · Liên hệ · Hoàn tiền |
| Công ty | Về chúng tôi · Blog · Tuyển dụng (optional) |
| Pháp lý | Điều khoản · Bảo mật · Cookie |

### 2.3 URL conventions

| Entity | Pattern | Example |
|---|---|---|
| Category | `/danh-muc/{slug}` | `/danh-muc/marketing` |
| Course | `/khoa-hoc/{slug}` | `/khoa-hoc/excel-co-ban-2025` |
| Combo | `/combo/{slug}` | `/combo/bo-tiktok-marketing` |
| Instructor | `/giang-vien/{slug}` | `/giang-vien/nguyen-van-a` |
| Learning | `/hoc-vien/khoa-hoc/{slug}/hoc` | Lesson player |
| Search | `/tim-kiem?q={query}&danh-muc={slug}` | Faceted URL |

---

## 3. User Flows

### 3.1 Flow map (high level)

```mermaid
flowchart TB
    subgraph Public["Public discovery"]
        HOME[Trang chủ]
        CAT[Danh mục]
        SEARCH[Tìm kiếm]
        DETAIL[Chi tiết khóa/combo]
    end

    subgraph Auth["Authentication"]
        LOGIN[Đăng nhập]
        REGISTER[Đăng ký]
    end

    subgraph Commerce["Purchase"]
        CART[Giỏ hàng]
        CHECKOUT[Thanh toán]
        SUCCESS[Thành công]
    end

    subgraph Learn["Learning"]
        DASH[Học viên dashboard]
        PLAYER[Trình học]
    end

    HOME --> CAT
    HOME --> SEARCH
    CAT --> DETAIL
    SEARCH --> DETAIL
    DETAIL --> CART
    DETAIL --> CHECKOUT
    CART --> CHECKOUT
    CHECKOUT --> LOGIN
    CHECKOUT --> REGISTER
    LOGIN --> CHECKOUT
    REGISTER --> CHECKOUT
    CHECKOUT --> SUCCESS
    SUCCESS --> DASH
    DASH --> PLAYER
    DETAIL -->|Đã mua| PLAYER
```

---

### 3.2 Flow A — Guest discovers and purchases

**Goal:** Visitor finds a course, pays, and starts learning.

| Step | Page | Action | Outcome |
|---|---|---|---|
| 1 | `/` | Browse hero CTA or category bento | Enters catalog |
| 2 | `/danh-muc/marketing` | Filter (giá, cấp độ, đánh giá) | Shortlist courses |
| 3 | `/khoa-hoc/{slug}` | Read curriculum, reviews, preview | Purchase intent |
| 4a | `/khoa-hoc/{slug}` | Click "Thêm vào giỏ" | Item in cart |
| 4b | `/khoa-hoc/{slug}` | Click "Mua ngay" | Skip to checkout |
| 5 | `/gio-hang` | Review items, apply mã giảm giá | Confirm cart |
| 6 | `/thanh-toan` | Guest prompted to login/register | Auth gate |
| 7 | `/dang-nhap` or `/dang-ky` | Complete auth | Return to checkout |
| 8 | `/thanh-toan` | Chọn phương thức, thanh toán | Payment processing |
| 9 | `/thanh-toan/thanh-cong` | See order summary | Enrollment created |
| 10 | `/hoc-vien/khoa-hoc/{slug}/hoc` | Click "Bắt đầu học" | First lesson opens |

**Design notes (from DESIGN_GUIDE):**
- Step 1–3: marketing container `max-w-[1400px]`, course cards `rounded-xl`
- Step 3: staggered `blur-fade` on hero block; single preview video anchor
- Step 9: success page uses Dub CTA pattern (clear next action, no dead end)

---

### 3.3 Flow B — Returning student continues learning

**Goal:** Logged-in user resumes where they left off.

| Step | Page | Action |
|---|---|---|
| 1 | `/dang-nhap` | Login |
| 2 | `/hoc-vien` | See "Tiếp tục học" card with last lesson |
| 3 | `/hoc-vien/khoa-hoc/{slug}/hoc?bai={id}` | Auto-resume lesson |
| 4 | — | Mark complete → next lesson |

**Shortcut paths:**
- Header avatar → "Khóa học của tôi"
- Email deep link → lesson URL with token

---

### 3.4 Flow C — Category browse (mega menu)

**Goal:** User explores one of 12 categories efficiently.

```
Header "Danh mục" hover/click
    → Mega menu (3–4 col grid, 12 category tiles)
    → /danh-muc/{slug}
        → Category hero (H1 + description)
        → Subcategory chips (if any)
        → Filter sidebar + course grid
        → Course card click → /khoa-hoc/{slug}
```

**Combo khóa học special case:**
- Mega menu tile links to `/combo` (not only category page)
- Category page `/danh-muc/combo-khoa-hoc` shows bundles with "Tiết kiệm X%" badge

---

### 3.5 Flow D — Combo bundle purchase

**Goal:** User buys a discounted bundle spanning multiple topics.

| Step | Page | Notes |
|---|---|---|
| 1 | `/` or `/combo` | Featured combos in bento grid (1 highlight `col-span-2`) |
| 2 | `/combo/{slug}` | Lists included courses, total vs bundle price |
| 3 | `/thanh-toan` | Single line item; enrolls all courses on success |
| 4 | `/hoc-vien/khoa-hoc` | All courses appear in "Của tôi" |

---

### 3.6 Flow E — Search and filter

**Goal:** User finds specific content by keyword + facets.

```
Any page → Search input (header)
    → /tim-kiem?q=excel
        → Tabs: Tất cả | Khóa học | Combo | Giảng viên
        → Facets: Danh mục, Giá, Cấp độ, Đánh giá, Thời lượng
        → Sort: Liên quan | Mới nhất | Bán chạy | Giá thấp→cao
        → Result cards → detail pages
```

**Empty state:** Suggest popular categories + top searches.

---

### 3.7 Flow F — Instructor publishes a course

**Goal:** Seller creates and lists a course (if marketplace model).

| Step | Page |
|---|---|
| 1 | `/dang-ky` (chọn "Tôi là giảng viên") |
| 2 | `/giang-vien-portal` |
| 3 | `/giang-vien-portal/khoa-hoc/tao` — metadata, category, price |
| 4 | Curriculum builder — chapters + lessons |
| 5 | Submit for review |
| 6 | `/admin/khoa-hoc` — admin approves |
| 7 | Course live at `/khoa-hoc/{slug}` |

---

### 3.8 Flow G — Wishlist to purchase

| Step | Page |
|---|---|
| 1 | Course detail → "Yêu thích" (heart) |
| 2 | `/hoc-vien/yeu-thich` |
| 3 | Select → Add to cart or Buy now |
| 4 | Standard checkout flow |

---

### 3.9 Personas and primary journeys

| Persona | Primary flows | Key pages |
|---|---|---|
| **Khách mới** | A, C, E | Home, category, detail, checkout |
| **Học viên** | B, G | Dashboard, player, my courses |
| **Giảng viên** | F | Instructor portal |
| **Quản trị viên** | — | Admin approval, reports |

---

## 4. Page Structure

Each page follows DESIGN_GUIDE section rhythm: **PageHeader / Hero → Content → Supporting → CTA → Footer**.

Layout tokens:
- Marketing pages: `container max-w-[1400px] px-4 lg:px-8`
- Section spacing: `py-10 md:py-14`, major breaks `mt-20`
- Cards: `rounded-xl border shadow-sm`
- Dashboard: Tremor-style KPI cards, `p-6`, dense grids

---

### 4.1 Trang chủ `/`

| # | Section | Content | DESIGN_GUIDE pattern |
|---|---|---|---|
| 0 | SiteBanner | Khuyến mãi / thông báo mới | Optional announcement pill |
| 1 | Hero | H1 value prop, search bar, CTA "Khám phá khóa học" + "Xem combo" | PageHeader, `blur-fade` stagger |
| 2 | Category bento | 12 category tiles (icon, title, course count) | Magic UI bento-grid; motion on 1–2 tiles |
| 3 | Combo nổi bật | 3–4 bundle cards, 1 highlight wide card | Dub feature grid + `col-span-2` |
| 4 | Khóa bán chạy | Horizontal scroll or 4-col grid | Course cards |
| 5 | Social proof | Số học viên, đánh giá, logo đối tác | Marquee, avatar clusters |
| 6 | Mới cập nhật | Latest courses grid | Standard card grid |
| 7 | Testimonials | 3–6 học viên quotes / video | TweetCard or video grid |
| 8 | CTA cuối | "Bắt đầu học ngay hôm nay" | Dub CTA panel `mt-32` |
| 9 | Footer | 4-column links | `py-16 gap-8` |

**Category bento layout (12 items):**

```
┌──────────────┬──────┬──────┐
│ Combo (2col) │ YT   │ CNTT │
├──────┬───────┼──────┼──────┤
│ MMO  │ Ngoại │ TKĐH │ Mkt  │
├──────┼───────┼──────┼──────┤
│ Đầu tư│ Tin học│ Dựng │ KD   │
├──────┴───────┴──────┴──────┤
│ TikTok (2col highlight)     │
└────────────────────────────┘
```

---

### 4.2 Danh mục index `/danh-muc`

| Section | Content |
|---|---|
| PageHeader | H1 "Danh mục khóa học", subtitle |
| Grid | 12 category cards (image, title, description, count) |
| CTA | "Không tìm thấy? Liên hệ tư vấn" |

---

### 4.3 Trang danh mục `/danh-muc/{slug}`

| Section | Content |
|---|---|
| Breadcrumb | Trang chủ → Danh mục → {Tên} |
| Category hero | H1, mô tả ngắn `max-w-xl`, optional banner image |
| Subcategory chips | Horizontal scroll filter (nếu có) |
| Toolbar | `{n} khóa học` · Sort dropdown · View grid/list |
| Main layout | Sidebar filters (desktop) + course grid |
| Sidebar filters | Giá · Cấp độ · Thời lượng · Đánh giá · Giảng viên |
| Course grid | 3-col → 2-col → 1-col responsive |
| Pagination | Page numbers or infinite scroll |
| Related | "Combo liên quan" (if not combo category) |

**Course card anatomy:**

```
┌─────────────────────────┐
│ Thumbnail (16:9)        │
│ [Badge: Bán chạy]       │
├─────────────────────────┤
│ Category chip           │
│ Title (line-clamp-2)    │
│ Giảng viên · ★ 4.8      │
│ ─────────────────────── │
│ 499.000₫  ~~799.000₫~~  │
└─────────────────────────┘
```

---

### 4.4 Chi tiết khóa học `/khoa-hoc/{slug}`

Two-column layout: content left (wide), sticky purchase card right.

| Section | Content |
|---|---|
| Breadcrumb | Trang chủ → Danh mục → Khóa học |
| Hero block | Title H1, subtitle, rating, enrolled count, last updated |
| Preview | Video trailer OR first free lesson (single visual anchor) |
| Sticky card (right) | Price, discount, CTA "Mua ngay" / "Thêm giỏ", includes list |
| Tabs | Tổng quan · Nội dung · Giảng viên · Đánh giá |
| Tab: Tổng quan | Bạn sẽ học được gì (bullet), yêu cầu, đối tượng |
| Tab: Nội dung | Accordion: Chương → Bài (duration, preview lock icon) |
| Tab: Giảng viên | Avatar, bio, stats, link to profile |
| Tab: Đánh giá | Rating breakdown + review list |
| Related courses | Same category carousel |
| Mobile sticky bar | Price + CTA fixed bottom |

---

### 4.5 Chi tiết combo `/combo/{slug}`

Same as course detail, plus:

| Section | Content |
|---|---|
| Savings badge | "Tiết kiệm 35%" prominently |
| Included courses | List cards with individual prices struck through |
| Total comparison | Tổng lẻ vs giá combo |
| CTA | "Mua combo" (enrolls all) |

---

### 4.6 Tìm kiếm `/tim-kiem`

| Section | Content |
|---|---|
| Search header | Input (pre-filled `q`), result count |
| Tabs | Tất cả / Khóa học / Combo / Giảng viên |
| Filters | Same as category (collapsible on mobile) |
| Results | Mixed or typed card list |
| Empty | Gợi ý danh mục + từ khóa phổ biến |

---

### 4.7 Giỏ hàng `/gio-hang`

| Section | Content |
|---|---|
| PageHeader | H1 "Giỏ hàng" |
| Line items | Thumbnail, title, remove, price |
| Combo grouping | Visual group if combo added |
| Summary card | Tạm tính, giảm giá, tổng |
| Coupon | Input mã giảm giá |
| CTA | "Tiếp tục thanh toán" |
| Empty | Illustration + "Khám phá khóa học" |

---

### 4.8 Thanh toán `/thanh-toan`

| Section | Content |
|---|---|
| Steps indicator | Giỏ hàng → Thanh toán → Hoàn tất |
| Left | Contact info, payment method (VN: MoMo, VNPay, chuyển khoản) |
| Right | Order summary (sticky) |
| Trust | SSL, hoàn tiền, hỗ trợ icons |
| Auth gate | Inline login/register if guest |

Layout: `max-w-screen-lg`, form `max-w-sm` per shadcn auth blocks.

---

### 4.9 Học viên dashboard `/hoc-vien`

Dashboard shell: sidebar nav + main content. Tremor KPI style.

| Section | Content |
|---|---|
| Welcome | "Xin chào, {name}" |
| KPI row | Khóa đang học · Hoàn thành · Giờ học · Chứng chỉ |
| Tiếp tục học | Hero card: last course, progress bar, CTA |
| Danh sách | Grid of enrolled courses with % progress |
| Gợi ý | "Có thể bạn thích" based on categories |

**Sidebar items:**
- Tổng quan
- Khóa học của tôi
- Tiến độ
- Đơn hàng
- Yêu thích
- Cài đặt
- Hỗ trợ

---

### 4.10 Trình học `/hoc-vien/khoa-hoc/{slug}/hoc`

Focused layout — minimal marketing chrome.

```
┌────────────────────────────────────────────────────┐
│ Header: course title · progress · exit to dashboard │
├──────────────────────┬─────────────────────────────┤
│                      │ Curriculum sidebar          │
│  Video / content     │ Chương 1                    │
│  player              │   ✓ Bài 1                   │
│                      │   → Bài 2 (active)          │
│                      │ Chương 2                    │
├──────────────────────┴─────────────────────────────┤
│ Bài trước · Đánh dấu hoàn thành · Bài tiếp theo    │
└────────────────────────────────────────────────────┘
```

| Section | Content |
|---|---|
| Player | Video embed or document viewer |
| Below player | Mô tả bài, tài liệu đính kèm, ghi chú |
| Sidebar | Collapsible curriculum tree |
| Navigation | Prev / next lesson |

---

### 4.11 Giảng viên portal `/giang-vien-portal`

| Page | Sections |
|---|---|
| Dashboard | KPI: doanh thu, học viên, đánh giá, khóa active · chart · recent enrollments |
| Khóa học list | Table/cards: status (draft/pending/live), actions |
| Tạo/sửa khóa | Stepper: Thông tin → Nội dung → Giá → Xuất bản |
| Doanh thu | Tremor charts, payout history |

---

### 4.12 Admin `/admin`

| Page | Sections |
|---|---|
| Dashboard | Platform KPIs: GMV, orders, users, courses |
| Duyệt khóa | Queue table with approve/reject |
| Quản lý danh mục | CRUD 12 categories + subcategories |
| Homepage | Banner, featured combos, bento order |

---

### 4.13 Auth pages

| Page | Structure |
|---|---|
| `/dang-nhap` | Centered card `max-w-sm`, logo, email/password, social login, link to register |
| `/dang-ky` | + name, role toggle (học viên / giảng viên), terms checkbox |
| `/quen-mat-khau` | Email input → confirmation message |

Pattern: shadcn login block — `min-h-svh flex items-center justify-center p-6 md:p-10`

---

### 4.14 Static pages

| Page | Structure |
|---|---|
| FAQ | Accordion grouped by topic (mua hàng, học tập, thanh toán, hoàn tiền) |
| Về chúng tôi | Hero + mission + team + stats |
| Liên hệ | Form + contact info card |
| Legal | Prose layout `max-w-xl`, typography H2/H3 hierarchy |

---

## 5. Content Types & Metadata

### Course entity

| Field | Used on |
|---|---|
| `title`, `slug`, `description` | Detail, cards, SEO |
| `category_id`, `subcategory_id` | Browse, filters |
| `instructor_id` | Detail, cards |
| `price`, `sale_price` | Cards, checkout |
| `level` (cơ bản / trung cấp / nâng cao) | Filters |
| `duration`, `lesson_count` | Cards, detail |
| `thumbnail`, `preview_video` | Cards, hero |
| `rating`, `review_count`, `enrollment_count` | Social proof |
| `curriculum[]` | Detail tab, player |
| `status` (draft / pending / published) | Admin, portal |

### Combo entity

| Field | Notes |
|---|---|
| `included_course_ids[]` | Min 2 courses |
| `bundle_price` | Must be < sum of parts |
| `savings_percent` | Display badge |

---

## 6. Cross-Cutting UX Rules

| Rule | Implementation |
|---|---|
| Category consistency | Every course belongs to exactly 1 of 12 top-level categories |
| Combo visibility | Appears in `/combo`, `/danh-muc/combo-khoa-hoc`, and homepage bento |
| Auth gates | Checkout, wishlist, player (enrolled only), portal |
| Breadcrumbs | All catalog + detail pages |
| SEO | Unique H1 per page; category pages have intro copy `max-w-xl` |
| Motion budget | 1 hero effect per page; stagger on hero text only |
| Mobile | Bottom sticky CTA on course detail; collapsible filters |
| Empty states | Every list/grid has guided empty state with CTA |

---

## 7. Phase Mapping (Implementation Order)

| Phase | Pages | Priority |
|---|---|---|
| **P0 — MVP** | Home, category, course detail, cart, checkout, auth, student dashboard, player | Launch |
| **P1** | Combo pages, search, instructor profiles, wishlist | +2 weeks |
| **P2** | Instructor portal, admin, blog | +4 weeks |
| **P3** | Certificates, advanced analytics, recommendations | Growth |

---

## 8. Sitemap ↔ Component Mapping

| UI component (from DESIGN_GUIDE) | Where used |
|---|---|
| PageHeader | Category index, static pages, cart |
| Bento grid | Homepage categories, featured combos |
| Course card (shadcn) | All catalog grids |
| MagicCard / effect wrap | 1–2 featured items on homepage |
| Marquee | Social proof logos |
| Tremor Metric cards | Student + instructor + admin dashboards |
| Dub CTA panel | Homepage footer, checkout success |
| List card (Dub) | Cart items, curriculum mobile |
| Accordion | FAQ, course curriculum |

---

*Companion to `DESIGN_GUIDE.md`. No implementation code — use as blueprint for WebSellCourt build.*
