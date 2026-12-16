# PTIT Dating

## Nguồn tham khảo

Ngày 16/12/2026, Firecrawl thu thập branding, nội dung, ảnh và screenshot toàn trang của hai trang chủ công khai trên desktop. Bản thu nhỏ lưu trong docs/ui. Quan sát này không bao gồm màn hình sau đăng nhập, hành vi mobile hay kết quả nghiên cứu người dùng.

| Nguồn | Quan sát từ screenshot | Dữ liệu branding do Firecrawl nhận diện |
| --- | --- | --- |
| [Hinge](https://hinge.co/) · [Ảnh chụp](docs/ui/ref0.png) | Ảnh đôi bạn bên đài phun nước phủ kín phần mở đầu, headline serif trắng đặt thấp. Phần tiếp theo có khoảng trắng lớn và nét vẽ tay. | Tiempos Headline, Modern Era, nền #FFFEFD và màu nhấn #67295F |
| [Bumble](https://bumble.com/) · [Ảnh chụp](docs/ui/ref1.png) | Chữ lớn trên nền vàng, ảnh chân dung chồng lên chữ. Các phần dưới ghép ảnh với một thông điệp ngắn và nút màu tối. | Bumble Sans, chữ #202020, nền nội dung #FFFFFF |

## Quyết định cho PTIT Dating

Ảnh bìa [campus.webp](public/campus.webp) được tạo riêng bằng ImageGen, minh họa sinh viên sau giờ học. Ảnh không xác nhận địa điểm thực tế. Logo [heart.svg](public/heart.svg) dùng chung cho favicon, đăng nhập và thanh điều hướng. Ảnh hồ sơ vẫn lấy từ dữ liệu mock Unsplash.

- Dùng Lora cho câu mở đầu và lời tự giới thiệu, Plus Jakarta Sans cho điều khiển và dữ liệu. Fontsource cung cấp font cục bộ có dấu tiếng Việt.
- Nền đăng nhập #FFFCF7, nền ứng dụng #FAF7F2, chữ #261F20 và hành động chính #CF2038. Chỉ phủ tối ảnh ở vùng cần đọc chữ. Dùng viền mảnh thay bóng đổ trên thẻ hồ sơ.
- Đăng nhập chia 55/45 trên desktop. Form rộng tối đa 410px. Dưới 741px, ảnh chuyển lên trên form. Tên tài khoản demo mở trực tiếp, Điền mẫu chỉ điền form.
- Khám phá dành 47% chiều ngang cho ảnh trong khung tối đa 940px. Lời gợi chuyện được ưu tiên trước tiểu sử. Trên mobile, chuyển nút quyết định lên trước sở thích, giữ thông tin đầy đủ trong Xem hồ sơ. Bộ lọc tuổi nằm trong Bộ lọc.
- Dùng phím trái hoặc A để bỏ qua, phải hoặc D để thích, I hoặc Space để xem hồ sơ. Không kích hoạt phím tắt khi modal hoặc drawer đang mở.

## Kiểm tra giao diện

Ảnh thu nhỏ từ Chrome với dữ liệu demo sau khi build.

| Màn hình | 1366 × 768 | 390 × 844 |
| --- | --- | --- |
| Đăng nhập | [Desktop](docs/ui/login1.png) | [Mobile](docs/ui/login2.png) |
| Khám phá | [Desktop](docs/ui/deck2.png) | [Mobile](docs/ui/deck1.png) |

Các kích thước và màu trong phần quyết định do dự án chọn. Chưa có dữ liệu người dùng thực để kết luận tỷ lệ hoàn tất đăng nhập hay ghép đôi thay đổi.
