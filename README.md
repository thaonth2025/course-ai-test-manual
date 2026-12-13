# Course AI Test Manual

Repo lưu trữ tài liệu kiểm thử (test documentation) được soạn với sự hỗ trợ của AI, phục vụ mục đích học tập/thực hành quy trình testing: viết đặc tả yêu cầu (SRS), checklist, test case... cho các hệ thống demo.

## Cấu trúc thư mục

```
.
├── docs/
│   ├── games/
│   │   ├── Game_Ideas_Mockup.html # Hình minh hoạ 5 ý tưởng game mới (kèm ảnh .png)
│   │   ├── Sudoku_Design.md      # Bản thiết kế game Sudoku (đã duyệt)
│   │   └── Vuon_Lon_Len_Design.md # Bản thiết kế game Vườn Lớn Lên (đã duyệt)
│   └── srs/
│       └── SRS_Login_Module.md   # SRS cho module Admin Login - Active eCommerce CMS (cms.anhtester.com)
├── games/
│   ├── index.html                # Màn hình Home "Vườn Trò Chơi": danh sách các game
│   ├── assets/                   # Logo (logo.svg, logo-512.png) và favicon (favicon-32.png, apple-touch-icon.png)
│   ├── bat-sau/
│   │   └── index.html            # Game dò sâu (kiểu dò mìn), 3 cỡ ruộng
│   ├── cho-ghep-ba/
│   │   └── index.html            # Game ghép 3 rau củ theo màn, có ô đặc biệt
│   ├── lat-the/
│   │   └── index.html            # Game lật thẻ tìm cặp rau củ, 3 mức
│   ├── sudoku/
│   │   └── index.html            # Game Sudoku 9×9, 4 mức độ, có chế độ rau củ
│   ├── tranh-o-so/
│   │   └── index.html            # Game tô ô theo số (nonogram), 10 bức tranh rau củ
│   ├── vuon-lon-len/
│   │   └── index.html            # Game gộp ô 4×4: hạt giống lớn lên thành cây cổ thụ
│   └── vuon-rau-noi-hinh/
│       └── index.html            # Game nối hình rau củ quả (kiểu Pikachu), mở trực tiếp bằng trình duyệt
└── reqs/
    └── requirements_login.md     # Ghi chú yêu cầu nghiệp vụ cho module Login
```

## Nội dung chính

### `docs/srs/SRS_Login_Module.md`
Đặc tả yêu cầu phần mềm (SRS) cho module **Đăng nhập (Login)** của khu vực quản trị hệ thống [Active eCommerce CMS](https://cms.anhtester.com/admin). Tài liệu được kiểm chứng trực tiếp bằng automation (Playwright), bao gồm: luồng đăng nhập, remember-me, quên/đặt lại mật khẩu, đăng xuất, giới hạn đăng nhập sai (throttle), và kiểm soát truy cập.

### `reqs/requirements_login.md`
Ghi chú yêu cầu nghiệp vụ liên quan đến module Login.

## Hệ thống được kiểm thử

- **Tên:** Active eCommerce CMS (Anh Tester Demo)
- **URL:** https://cms.anhtester.com/admin

## Ghi chú

- File `.env` không được commit vào repo (xem `.gitignore`).
