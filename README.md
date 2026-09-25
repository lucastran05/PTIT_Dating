# ❤️ PTIT Dating - Nền tảng Kết nối & Hẹn hò Sinh viên PTIT
> **Báo cáo Đồ án / Bài tập lớn Thực hành Lập trình Web**  
> Học viện Công nghệ Bưu chính Viễn thông (PTIT)  
> Kiến trúc: **MVC cho React** • Công nghệ: **React 18 + Vite + Ant Design 5 + Leaflet** • Dữ liệu: **Client-side LocalStorage Engine**

---

## 📋 Mục lục Báo cáo
1. [Giới thiệu Đề tài & Mục tiêu Đồ án](#1-giới-thiệu-đề-tài--mục-tiêu-đồ-án)
2. [Công nghệ & Thư viện Sử dụng](#2-công-nghệ--thư-viện-sử-dụng)
3. [Kiến trúc Hệ thống (Mô hình MVC cho React)](#3-kiến-trúc-hệ-thống-mô-hình-mvc-cho-react)
4. [Cấu trúc Thư mục Toàn bộ Dự án](#4-cấu-trúc-thư-mục-toàn-bộ-dự-án)
5. [Cơ sở Dữ liệu & Cấu trúc Mock Data (localStorage)](#5-cơ-sở-dữ-liệu--cấu-trúc-mock-data-localstorage)
6. [Chi tiết Các Module & Tính năng Nổi bật](#6-chi-tiết-các-module--tính-năng-nổi-bật)
   - 6.1. [Xác thực & Phiên làm việc (Auth Module)](#61-xác-thực--phiên-làm-việc-auth-module)
   - 6.2. [Khám phá & Thuật toán Quẹt thẻ (Discover Module)](#62-khám-phá--thuật-toán-quẹt-thẻ-discover-module)
   - 6.3. [Bản đồ Tương tác & Khẳng định Chủ quyền Lãnh thổ Việt Nam](#63-bản-đồ-tương-tác--khẳng-định-chủ-quyền-lãnh-thổ-việt-nam)
   - 6.4. [Chuẩn hóa Địa chỉ 2 Cấp VietMap & Tìm kiếm Vùng lân cận](#64-chuẩn-hóa-địa-chỉ-2-cấp-vietmap--tìm-kiếm-vùng-lân-cận)
   - 6.5. [Quản lý Lượt Thích & Danh sách Ghép đôi (Likes & Matches)](#65-quản-lý-lượt-thích--danh-sách-ghép-đôi-likes--matches)
   - 6.6. [Nhắn tin Trò chuyện Thời gian thực Giả lập & Auto-Reply](#66-nhắn-tin-trò-chuyện-thời-gian-thực-giả-lập--auto-reply)
   - 6.7. [Quản lý Hồ sơ & Công cụ Cắt ảnh Avatar Tương tác](#67-quản-lý-hồ-sơ--công-cụ-cắt-ảnh-avatar-tương-tác)
   - 6.8. [Cài đặt, Quyền riêng tư & Bảo mật](#68-cài-đặt-quyền-riêng-tư--bảo-mật)
7. [Luồng Nghiệp vụ Trọng tâm (Flowcharts)](#7-luồng-nghiệp-vụ-trọng-tâm-flowcharts)
8. [Kiểm thử Phần mềm (Automated Unit Tests & Checklist)](#8-kiểm-thử-phần-mềm-automated-unit-tests--checklist)
9. [Hướng dẫn Cài đặt & Triển khai Demo](#9-hướng-dẫn-cài-đặt--triển-khai-demo)
10. [Kết luận & Hướng Phát triển](#10-kết-luận--hướng-phát-triển)

---

## 1. Giới thiệu Đề tài & Mục tiêu Đồ án

### 1.1. Bối cảnh đề tài
Sinh viên Học viện Công nghệ Bưu chính Viễn thông (PTIT) tại 2 cơ sở đào tạo chính (Hà Nội & TP. Hồ Chí Minh) có nhu cầu kết nối bạn bè, tìm bạn cùng phòng trọ, bạn học tập nhóm đồ án và hẹn hò tình cảm. **PTIT Dating** là nền tảng mạng xã hội kết bạn/hẹn hò được thiết kế đặc thù theo văn hóa sinh viên PTIT:
- Nhận diện thương hiệu sắc đỏ chủ đạo của Học viện (`#e60012`).
- Phân loại rõ khóa đào tạo (`D20`, `D21`, `D22`, `D23...`), ngành học (`CNTT`, `ATTT`, `DTVT`, `DPT`, `TMĐT`, `QTKD...`) và cơ sở (`Hà Nội`, `TP.HCM`).
- Tích hợp tiêu chí kết nối đồng hương quê quán, bán kính trọ quanh các cụm trường (Hà Đông, Triều Khúc, Man Thiện, Linh Trung).

### 1.2. Mục tiêu kỹ thuật
- Xây dựng ứng dụng Web Frontend hiện đại chuẩn kiến trúc **MVC (Model - View - Controller)**.
- Đảm bảo tính độc lập giữa nghiệp vụ cốt lõi (Pure JS Models) và giao diện trực quan (React Components).
- Mô phỏng toàn diện một hệ thống Single Page Application (SPA) hoàn chỉnh mà không phụ thuộc vào backend server (sử dụng Engine Mock Storage với độ trễ và bất đồng bộ thực tế).
- Đạt 100% tỷ lệ vượt qua các bài kiểm thử đơn vị tự động (Automated Unit Tests) và đóng gói production tối ưu với bundler Vite.

---

## 2. Công nghệ & Thư viện Sử dụng

| Công nghệ / Thư viện | Phiên bản | Mục đích & Trách nhiệm |
| :--- | :--- | :--- |
| **React** | `^18.3.1` | Thư viện giao diện chính, quản lý State, Context API và Virtual DOM |
| **Vite** | `^6.2.0` | Công cụ Build Tool & Bundler thế hệ mới với Hot Module Replacement (HMR) cực nhanh |
| **Ant Design (antd)** | `^5.24.3` | Hệ thống Design System hoàn chỉnh (Form, Card, Modal, Slider, Select, Popconfirm, Drawer, Grid Row/Col) |
| **@ant-design/icons** | `^5.6.1` | Bộ icon vector chính thức, đảm bảo tính đồng bộ nhận diện thương hiệu |
| **React Router DOM** | `^7.18.4` | Định tuyến Single Page Application (SPA), điều hướng bảo vệ Protected/Public Routes |
| **Leaflet** | `^1.9.4` | Bản đồ tương tác tọa độ địa lý, hiển thị bán kính khoảng cách dater quanh vị trí cá nhân |
| **Day.js** | `^1.11.13`| Xử lý ngày tháng năm sinh, định dạng mốc thời gian tin nhắn chat |

---

## 3. Kiến trúc Hệ thống (Mô hình MVC cho React)

Dự án áp dụng mô hình phân tách trách nhiệm nghiêm ngặt để mã nguồn dễ bảo trì, dễ mở rộng và kiểm thử độc lập:

```mermaid
graph TD
    subgraph View ["Lớp Hiển thị (View)"]
        JSX[React JSX Components]
        ANTD[Ant Design UI Elements]
        LEAFLET[Leaflet Map Layer]
    end

    subgraph Controller ["Lớp Điều phối (Controller)"]
        HOOKS[Custom Hooks: useDiscover, useChat, useProfile...]
        STATE[Local React State & Event Handlers]
    end

    subgraph Model ["Lớp Nghiệp vụ (Model)"]
        UM[UserModel.js]
        SM[SwipeModel.js]
        MM[MatchModel.js]
        CM[ChatModel.js]
    end

    subgraph Service ["Lớp Dữ liệu (Service & Storage)"]
        MOCK[mockService.js]
        STORAGE[storageService.js]
        LS[(Browser localStorage)]
    end

    JSX -->|Phát sinh sự kiện onClick, onSwipe| HOOKS
    HOOKS -->|Tính toán nghiệp vụ| Model
    HOOKS -->|Truy xuất / Ghi nhận dữ liệu| Service
    Service -->|I/O an toàn có prefix| LS
    HOOKS -->|Trả State & Handlers| JSX
    Model -.->|Không phụ thuộc React/JSX| PureJS[Pure JS Unit Tests]
```

- **Model (`src/models/`)**: Chứa 100% thuật toán và logic nghiệp vụ thuần túy JavaScript (Pure JS). Tuyệt đối **không** import React hay Ant Design. Nhờ đó, lớp này có thể chạy kiểm thử độc lập trực tiếp bằng Node.js CLI mà không cần trình duyệt.
- **View (`src/views/` & `src/components/`)**: Chịu trách nhiệm hiển thị giao diện qua JSX và Ant Design. View chỉ nhận props hoặc gọi các handler từ Controller, không trực tiếp thao tác với `localStorage`.
- **Controller (`src/controllers/`)**: Các custom hooks đóng vai trò nhạc trưởng điều phối dữ liệu giữa Model, Service và View; quản lý trạng thái loading, filter, cuộn trang.
- **Service (`src/services/`)**: Lớp chịu trách nhiệm đọc/ghi dữ liệu an toàn vào `localStorage`, seed dữ liệu ban đầu từ file JSON, mô phỏng bất đồng bộ độ trễ mạng thực tế.

---

## 4. Cấu trúc Thư mục Toàn bộ Dự án

```text
PTIT_Dating/
├── dist/                             # Kết quả đóng gói production (HTML, CSS, JS minified)
├── node_modules/                     # Thư mục phụ thuộc NPM
├── public/                           # Tài nguyên tĩnh phục vụ public URL
├── src/
│   ├── assets/                       # Biểu tượng, logo tĩnh
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatUserProfilePanel.jsx  # Cột thông tin chi tiết bạn chat bên phải
│   │   │   ├── ChatWindow.jsx            # Khung chat: tin nhắn, divider ngày, thanh nhập liệu
│   │   │   ├── ConversationList.jsx      # Danh sách cuộc trò chuyện, tìm kiếm, badge chưa đọc
│   │   │   └── MessageBubble.jsx         # Bong bóng tin nhắn người gửi / người nhận
│   │   ├── common/
│   │   │   ├── BottomNav.jsx         # Thanh điều hướng cố định dưới đáy mobile
│   │   │   ├── Footer.jsx            # Chân trang thông tin bản quyền & liên hệ
│   │   │   └── Navbar.jsx            # Thanh điều hướng desktop, avatar, badge tin nhắn
│   │   ├── discover/
│   │   │   ├── CampusMapFilter.jsx   # Bản đồ Leaflet bán kính & khẳng định chủ quyền lãnh thổ
│   │   │   ├── DiscoverLeftSidebar.jsx  # Cột trái: Mini profile & bộ lọc nhanh
│   │   │   └── DiscoverRightSidebar.jsx # Cột phải: Match gần đây & gợi ý điểm hẹn PTIT
│   │   └── profile/
│   │       ├── FilterDrawer.jsx      # Drawer lọc độ tuổi, cơ sở, mục đích, sở thích, địa chỉ 2 cấp
│   │       ├── ImageCropModal.jsx    # Modal cắt ảnh đại diện trực tiếp bằng Canvas HTML5
│   │       ├── MatchModal.jsx        # Modal chúc mừng ghép đôi hai chiều thành công
│   │       ├── ProfileCard.jsx       # Card vuốt chạm tương tác cử chỉ Pointer Events
│   │       └── ProfileDetailModal.jsx# Modal xem chi tiết hồ sơ cá nhân dater
│   ├── context/
│   │   └── AuthContext.jsx           # Quản lý phiên đăng nhập toàn cục & badge tin nhắn
│   ├── controllers/
│   │   ├── useAuthController.js      # Điều phối xác thực đăng nhập
│   │   ├── useChatController.js      # Điều phối hội thoại, gửi nhận, timer phản hồi tự động
│   │   ├── useDiscoverController.js  # Điều phối quẹt thẻ, cử chỉ kéo thẻ, bộ lọc tìm kiếm
│   │   ├── useLikesController.js     # Điều phối danh sách đã thích & trạng thái phản hồi
│   │   ├── useMatchesController.js   # Điều phối danh sách ghép đôi & hủy ghép đôi
│   │   ├── useProfileController.js   # Điều phối form cập nhật hồ sơ cá nhân
│   │   └── useSettingsController.js  # Điều phối danh sách chặn & reset dữ liệu
│   ├── data/
│   │   ├── vietmap/
│   │   │   └── vietmapNewAdminData.js# 34 Tỉnh/Thành & 3.321 Xã/Phường chuẩn VietMap
│   │   ├── profiles.js               # Ảnh fallback & dữ liệu profile bổ trợ
│   │   └── vietnamAddressData.js     # Danh mục hành chính & giải thuật tính vùng gần
│   ├── layouts/
│   │   └── MainLayout.jsx            # Layout tổng khung sườn ứng dụng
│   ├── mock/                         # Các file JSON khởi tạo hạt giống (Seed Data)
│   │   ├── autoReplies.json          # Thư viện câu trả lời tự động thông minh theo ngữ cảnh
│   │   ├── conversations.json        # Dữ liệu hội thoại mẫu
│   │   ├── interests.json            # 36 sở thích phân loại chuyên ngành & phong cách sống
│   │   ├── matches.json              # Dữ liệu ghép đôi khởi tạo
│   │   ├── messages.json             # Lịch sử tin nhắn mẫu
│   │   ├── settings.json             # Cài đặt người dùng
│   │   ├── swipes.json               # Dữ liệu lịch sử quẹt ban đầu
│   │   └── users.json                # 12 hồ sơ sinh viên PTIT chuẩn hóa
│   ├── models/                       # Lớp nghiệp vụ thuần túy JavaScript (Pure JS)
│   │   ├── ChatModel.js              # Định dạng ngày giờ, tính tin chưa đọc, logic phản hồi
│   │   ├── MatchModel.js             # Thuật toán sinh pairKey, trạng thái match
│   │   ├── SwipeModel.js             # Logic thích 2 chiều, lọc lịch sử quẹt
│   │   └── UserModel.js              # Tính tuổi, validate hồ sơ, thuật toán lọc dater
│   ├── routes/
│   │   └── AppRoutes.jsx             # Định tuyến phân quyền Public / Protected
│   ├── services/
│   │   ├── mockService.js            # Khởi tạo mock data & giả lập API bất đồng bộ
│   │   └── storageService.js         # Wrapper an toàn cho LocalStorage (Prefix, Quota check)
│   ├── views/                        # Các màn hình chính
│   │   ├── auth/LoginView.jsx        # Đăng nhập bằng mã sinh viên / 1-click Demo
│   │   ├── chat/ChatView.jsx         # Khung nhắn tin trò chuyện
│   │   ├── discover/DiscoverView.jsx # Màn hình quẹt thẻ tìm bạn
│   │   ├── likes/LikesView.jsx       # Quản lý danh sách người đã thích
│   │   ├── matches/MatchesView.jsx   # Quản lý danh sách người đã ghép đôi
│   │   ├── profile/ProfileView.jsx   # Chỉnh sửa hồ sơ cá nhân
│   │   └── settings/SettingsView.jsx # Cài đặt quyền riêng tư & danh sách chặn
│   ├── App.css                       # Stylesheet tùy biến, CSS Variables, Responsive
│   ├── App.jsx                       # Bọc Antd ConfigProvider, Router, AuthProvider
│   ├── index.css                     # Global Reset CSS
│   └── main.jsx                      # Entry Point React DOM
├── test_models.js                    # Bộ kiểm thử đơn vị tự động độc lập 22/22 test cases
├── index.html                        # HTML Entry point
├── package.json                      # Cấu hình dependency & kịch bản npm scripts
├── vite.config.js                    # Cấu hình đóng gói bundler Vite
└── README.md                         # Báo cáo toàn diện dự án
```

---

## 5. Cơ sở Dữ liệu & Cấu trúc Mock Data (localStorage)

Dữ liệu được quản lý tự động bởi `storageService.js` với tiền tố `ptit_dating_v2_`:

| Key Storage | Nguồn gốc File | Mục đích lưu trữ |
| :--- | :--- | :--- |
| `users` | `src/mock/users.json` | Danh sách hồ sơ sinh viên, thông tin ngành học, quê quán, nơi ở hiện tại, tọa độ |
| `swipes` | `src/mock/swipes.json` | Lịch sử quẹt thẻ: `userId`, `targetId`, `action` (`like` hoặc `pass`), `createdAt` |
| `matches` | `src/mock/matches.json` | Các cặp ghép đôi: `user1Id`, `user2Id`, `pairKey`, `status` (`active`/`inactive`) |
| `conversations`| `src/mock/conversations.json` | Các cuộc trò chuyện: `participantIds`, `lastReadAt` |
| `messages` | `src/mock/messages.json` | Danh sách tin nhắn: `id`, `conversationId`, `senderId`, `content`, `createdAt` |
| `settings` | `src/mock/settings.json` | Cài đặt người dùng: `blockedUserIds`, `autoReplyEnabled`, `radiusKm` |
| `interests` | `src/mock/interests.json` | Thư viện 36 sở thích phân loại danh mục |
| `auto_replies` | `src/mock/autoReplies.json` | Kho câu trả lời tự động thông minh theo từ khóa |

---

## 6. Chi tiết Các Module & Tính năng Nổi bật

### 6.1. Xác thực & Phiên làm việc (Auth Module)
- **Đăng nhập linh hoạt:** Đăng nhập theo chuẩn form Mã sinh viên (`B22DCCN001`, mật khẩu `ptit123456`) hoặc nút **Đăng nhập nhanh 1 chạm (Quick Fill)** chọn ngay tài khoản demo chính (`Nguyễn Minh Anh - Nữ` hoặc `Trần Hoàng Nam - Nam`).
- **Phân quyền Route:** `PublicRoute` tự chuyển hướng vào `/discover` nếu đã đăng nhập; `ProtectedRoute` chuyển hướng về `/login` nếu phiên đăng nhập không tồn tại.

### 6.2. Khám phá & Thuật toán Quẹt thẻ (Discover Module)
- **Cử chỉ Quẹt thẻ Tự nhiên:** Dùng HTML5 **Pointer Events** (`onPointerDown`, `onPointerMove`, `onPointerUp`) hỗ trợ cả chuột trên PC và cảm ứng vuốt trên Smartphone. Thẻ xoay theo góc tương tác và hiển thị Stamp Badge chuyển màu sống động (*"THÍCH"* xanh lá, *"BỎ QUA"* đỏ).
- **Phím tắt Bàn phím:**
  - `←` hoặc `A`: Bỏ qua hồ sơ.
  - `→` hoặc `D`: Thích hồ sơ.
  - `Space` hoặc `I`: Mở modal xem thông tin chi tiết.
- **Thuật toán Loại trừ Thông minh:** `UserModel.filterDiscoverUsers` tự động loại bỏ chính bản thân người đăng nhập, loại bỏ những người đã từng quẹt trong quá khứ và những người nằm trong danh sách bị chặn (`blockedUsers`).

### 6.3. Bản đồ Tương tác & Khẳng định Chủ quyền Lãnh thổ Việt Nam
- Sử dụng **Leaflet Map** với lớp nền Tile Layer chuẩn tiếng Việt (`hl=vi`).
- **Tuân thủ Chủ quyền Quốc gia:** Hiển thị trực quan và trang trọng hai cụm cờ đỏ sao vàng khẳng định chủ quyền lãnh thổ Việt Nam đối với **Quần đảo Hoàng Sa** và **Quần đảo Trường Sa 🇻🇳**.
- **Vòng tròn Bán kính Tìm kiếm:** Vẽ bán kính động (từ 1km đến 20km) bao quanh nơi ở hiện tại của sinh viên, cho phép dater xem khoảng cách tương đối so với các bạn khác quanh trường.

### 6.4. Chuẩn hóa Địa chỉ 2 Cấp VietMap & Tìm kiếm Vùng lân cận
- **Tích hợp Dữ liệu VietMap mới:** 34 Tỉnh/Thành phố và 3.321 Xã/Phường/Thị trấn mới trên cả nước.
- **Gắn nhãn Đồng hương & Khoảng cách:**
  - Cùng Phường/Xã: Gắn huy hiệu `"Cực gần (~1km)"`.
  - Cùng Tỉnh/Thành: Gắn huy hiệu `"Cùng Tỉnh/Thành"`.
  - Cùng Quê gốc: Gắn huy hiệu `"Đồng hương PTIT"`.
- **Bảo mật Vị trí Cá nhân:** Tùy chọn ẩn số nhà/địa chỉ cụ thể, chỉ hiển thị tên Phường/Xã và cự ly ước tính nhằm đảm bảo an toàn cho sinh viên.

### 6.5. Quản lý Lượt Thích & Danh sách Ghép đôi (Likes & Matches)
- **Kiểm tra Thích Hai chiều (Mutual Like):** Khi Người A thích Người B và Người B cũng thích Người A, `SwipeModel.checkMutualLike` kích hoạt, lập tức tạo bản ghi `Match` với khóa đối xứng `pairKey = [idA, idB].sort().join('_')`.
- **Modal Chúc mừng:** Hiển thị hiệu ứng avatar lồng ghép trái tim với hai nút thao tác tức thì: *"Nhắn tin ngay"* hoặc *"Tiếp tục khám phá"*.
- **Hủy Ghép đôi (Unmatch):** Thao tác hủy ghép đôi an toàn có hộp thoại xác nhận `Popconfirm`, vô hiệu hóa cuộc trò chuyện và cập nhật danh sách tức thì.

### 6.6. Nhắn tin Trò chuyện Thời gian thực Giả lập & Auto-Reply
- **Trải nghiệm Trò chuyện Chân thực:**
  - Bong bóng tin nhắn đổi màu theo người gửi (`linear-gradient` đỏ PTIT cho người gửi, nền trắng tinh tế cho đối phương).
  - Phân cách mốc ngày (`Hôm nay`, `Hôm qua`, `DD/MM/YYYY`).
  - Phím `Enter` gửi tin nhắn (hỗ trợ bộ gõ tiếng Việt Telex/VNI mà không bị gửi nhầm khi đang gõ tổ hợp ký tự).
- **Phản hồi Tự động Theo Ngữ cảnh:** Tích hợp bộ máy phân tích từ khóa tin nhắn của sinh viên PTIT (ví dụ: chào hỏi, học tập, đồ án, rủ đi trà sữa, căn tin PTIT) với hiệu ứng đang nhập tin nhắn (*"Đối phương đang nhập..."*) sau độ trễ ngẫu nhiên từ 1 - 2.5 giây.
- **Quản lý Chưa đọc (Unread Count):** Tự động tính toán số tin nhắn mới gửi sau mốc `lastReadAt` và cập nhật trực tiếp lên các biểu tượng Badge trên Navbar và BottomNav.

### 6.7. Quản lý Hồ sơ & Công cụ Cắt ảnh Avatar Tương tác
- **Form Dữ liệu Toàn diện:** Cập nhật họ tên, ngày sinh (tự động tính tuổi theo năm hiện tại), giới tính, chiều cao, ngành học, khóa học, cơ sở PTIT, mục đích kết nối, châm ngôn hẹn hò, cung hoàng đạo, MBTI và thói quen sinh hoạt.
- **Công cụ Cắt ảnh (Image Crop Modal):**
  - Tích hợp Canvas HTML5 xử lý ảnh trực tiếp tại trình duyệt client.
  - Hỗ trợ kéo di chuyển ảnh, phóng to/thu nhỏ (Zoom Slider), xoay 90 độ và xuất ảnh định dạng tiêu chuẩn tròn cho avatar.

### 6.8. Cài đặt, Quyền riêng tư & Bảo mật
- **Danh sách Chặn (Block List):** Chặn người dùng gây phiền toái, tự động hủy lượt ghép đôi và ẩn người đó khỏi danh sách khám phá.
- **Bỏ chặn (Unblock):** Dễ dàng khôi phục quyền xuất hiện của người dùng bất kỳ.

---

## 7. Luồng Nghiệp vụ Trọng tâm (Flowcharts)

### 7.1. Luồng Quẹt Thẻ & Tạo Ghép Đôi (Swipe & Match Flow)
```mermaid
sequenceDiagram
    autonumber
    actor User as Sinh viên
    participant View as DiscoverView
    participant Ctrl as useDiscoverController
    participant SModel as SwipeModel
    participant MModel as MatchModel
    participant CModel as ChatModel
    participant Srv as mockService

    User->>View: Kéo thẻ sang phải (Like)
    View->>Ctrl: handleSwipe('like')
    Ctrl->>Srv: recordSwipe(currentUserId, targetId, 'like')
    Ctrl->>SModel: checkMutualLike(targetId, currentUserId)
    alt Đối phương đã thích từ trước
        SModel-->>Ctrl: true (Ghép đôi thành công)
        Ctrl->>MModel: createMatchRecord(currentUserId, targetId)
        Ctrl->>CModel: createConversationRecord(currentUserId, targetId)
        Ctrl->>View: Bật MatchModal (Chúc mừng ghép đôi)
    else Chưa có lượt thích đối ứng
        SModel-->>Ctrl: false (Chờ đối phương thích lại)
        Ctrl->>View: Chuyển sang hồ sơ tiếp theo
    end
```

### 7.2. Luồng Nhắn Tin & Phản Hồi Tự Động (Chat & Auto-Reply Flow)
```mermaid
sequenceDiagram
    autonumber
    actor User as Sinh viên
    participant View as ChatWindow
    participant Ctrl as useChatController
    participant CModel as ChatModel
    participant Srv as mockService

    User->>View: Nhập tin nhắn & gõ Enter
    View->>Ctrl: onSendMessage()
    Ctrl->>Srv: saveMessage(conversationId, currentUserId, content)
    Ctrl->>View: Cập nhật tin nhắn lên màn hình
    Note over Ctrl,View: Kích hoạt Timer giả lập phản hồi (1.5s - 2.5s)
    Ctrl->>View: Hiển thị "Đối phương đang nhập..."
    Ctrl->>CModel: getSmartAutoReply(content, otherUser)
    Ctrl->>Srv: saveMessage(conversationId, otherUserId, replyContent)
    Ctrl->>View: Ẩn typing indicator, render tin nhắn phản hồi
```

---

## 8. Kiểm thử Phần mềm (Automated Unit Tests & Checklist)

### 8.1. Kiểm thử Đơn vị Tự động (Automated Unit Tests)
Dự án được trang bị kịch bản kiểm thử độc lập viết trong [test_models.js](file:///c:/Users/lucas-tran/Documents/Subjects/Year4/HK1-LTW/PTIT_Dating/test_models.js) thực thi trực tiếp bằng Node.js CLI:

```bash
npm run test
```

**Kết quả kiểm thử thực tế đạt 22/22 kịch bản thành công (100% PASS):**
```text
--- STARTING BUSINESS LOGIC TESTS ---

[1. Testing UserModel]
✅ PASSED: Calculate age returns correct age >= 20
✅ PASSED: Calculate age returns < 18 for young date
✅ PASSED: Reject user under 18
✅ PASSED: Reject whitespace-only name
✅ PASSED: Accept valid profile
✅ PASSED: filterDiscoverUsers excludes self & swiped, filters by campus

[2. Testing SwipeModel]
✅ PASSED: Mutual like detected between u1 and u2
✅ PASSED: Non-existent like returns false
✅ PASSED: getSwipedTargetIds gets all targets of current user

[3. Testing MatchModel]
✅ PASSED: generatePairKey is commutative / sorted
✅ PASSED: createMatchRecord sets active status
✅ PASSED: deactivateMatch updates status to inactive

[4. Testing ChatModel]
✅ PASSED: Unread count for u1 should be 1 (actual: 1)
✅ PASSED: Contextual auto reply matches study topic

[5. Testing Vietnam 2-Level Address & Regional Matching]
✅ PASSED: Same ward match returns 100 score
✅ PASSED: Same district match returns 75 score
✅ PASSED: Same city match returns 45 score
✅ PASSED: Different city match returns 0 score
✅ PASSED: Exact hometown match
✅ PASSED: Different hometown returns false
✅ PASSED: regionalScope=same_ward filters only same ward users
✅ PASSED: regionalScope=same_hometown filters only same hometown users

🎉 ALL 22/22 TESTS PASSED SUCCESSFULLY!
```

### 8.2. Checklist Kiểm thử Thủ công (Manual Test Verification)
- [x] Đăng nhập nhanh tài khoản mẫu **Nguyễn Minh Anh** (`user-1`).
- [x] Quẹt thẻ tương tác mượt mà trên `/discover`, kiểm tra cử chỉ kéo chuột / phím tắt bàn phím (`←` và `→`).
- [x] Thử quẹt thích **Đỗ Phương Thảo** (`user-7`) để kích hoạt MatchModal ghép đôi thành công.
- [x] Chuyển hướng sang `/chat`, gửi tin nhắn và quan sát hiệu ứng typing indicator phản hồi tự động thông minh.
- [x] Kiểm tra huy hiệu số lượng tin nhắn chưa đọc (Badge) cập nhật chính xác trên Navbar và BottomNav.
- [x] Mở bản đồ sinh viên PTIT tại bộ lọc Khám phá, kiểm tra hiển thị bán kính và cờ chủ quyền Hoàng Sa & Trường Sa 🇻🇳.
- [x] Truy cập `/profile`, tải ảnh đại diện từ máy tính, cắt ảnh vuông bằng Modal Crop và lưu hồ sơ thành công.
- [x] Vào `/settings`, kiểm tra chức năng xem danh sách chặn và mở chặn người dùng.

---

## 9. Hướng dẫn Cài đặt & Triển khai Demo

### 9.1. Yêu cầu môi trường
- **Node.js**: Phiên bản 18.x trở lên (khuyến nghị Node 20.x hoặc 22.x LTS).
- **Trình duyệt**: Google Chrome, Cốc Cốc, Microsoft Edge, Mozilla Firefox hoặc Safari bản mới nhất.

### 9.2. Các bước cài đặt và vận hành
```bash
# Bước 1: Mở thư mục dự án và cài đặt dependencies
npm install

# Bước 2: Chạy kiểm thử tự động toàn bộ logic nghiệp vụ Model
npm run test

# Bước 3: Khởi chạy môi trường phát triển (Dev server)
npm run dev
# Mở trình duyệt truy cập: http://localhost:5173/

# Bước 4: Kiểm tra đóng gói mã nguồn Production Bundle
npm run build

# Bước 5: Xem trước bản đóng gói Production
npm run preview
```

### 9.3. Danh sách Tài khoản Trải nghiệm Demo

| Mã sinh viên | Mật khẩu | Chủ tài khoản | Vai trò & Kịch bản thử nghiệm |
| :--- | :--- | :--- | :--- |
| `B22DCCN001` | `ptit123456` | **Nguyễn Minh Anh** (Nữ - D22 CNTT Hà Nội) | **Tài khoản chính**: Đã có 3 match sẵn, có tin nhắn chưa đọc, nhận sẵn lượt thích từ dater khác để thử tính năng Match tức thì. |
| `B21DCAT002` | `ptit123456` | **Trần Hoàng Nam** (Nam - D21 ATTT Hà Nội) | **Tài khoản đối ứng**: Đã thích dater khác, dùng để kiểm tra tính độc lập dữ liệu giữa hai người dùng trên cùng một máy. |

---

## 10. Kết luận & Hướng Phát triển

### 10.1. Kết quả đạt được
- Xây dựng thành công nền tảng kết nối hẹn hò sinh viên hoàn chỉnh về giao diện, thẩm mỹ cao theo phong cách PTIT hiện đại.
- Ứng dụng xuất sắc mô hình kiến trúc MVC trong hệ sinh thái React, phân định rõ ràng giữa View, Controller, Model và Storage Service.
- Đáp ứng đầy đủ tính năng phức tạp: Quẹt thẻ cử chỉ Pointer Events, Bản đồ Leaflet chuẩn hóa lãnh thổ, Cắt ảnh đại diện Canvas client-side, Chat thời gian thực giả lập và Hệ thống địa chỉ hành chính VietMap mới.
- Mã nguồn được rà soát, dọn dẹp sạch sẽ, không còn file rác, import thừa hay dead code; 100% bài kiểm thử đơn vị vượt qua an toàn.

### 10.2. Hướng phát triển trong tương lai
- Kết nối với RESTful API Backend (Node.js Express / NestJS / Spring Boot) và hệ quản trị cơ sở dữ liệu (PostgreSQL / MongoDB).
- Nâng cấp kênh chat sang giao thức **WebSocket (Socket.io)** để nhắn tin trực tiếp giữa hai thiết bị thực tế.
- Tích hợp xác thực sinh viên qua cổng thông tin QLĐT Học viện (SSO PTIT).
- Bổ sung tính năng gọi video (WebRTC) và câu lạc bộ ghép đôi học tập theo nhóm môn học.

---
*Báo cáo dự án thực hành môn học Lập trình Web - Học viện Công nghệ Bưu chính Viễn thông.*
