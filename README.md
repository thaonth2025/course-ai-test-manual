# Course AI Test Manual

Repo lưu trữ tài liệu kiểm thử (test documentation) được soạn với sự hỗ trợ của AI, phục vụ mục đích học tập/thực hành quy trình testing: viết đặc tả yêu cầu (SRS), checklist, test case... cho các hệ thống demo.

## Cấu trúc thư mục

```
.
├── docs/
│   └── srs/
│       └── SRS_Login_Module.md   # SRS cho module Admin Login - Active eCommerce CMS (cms.anhtester.com)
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
- Bộ game **Vườn Trò Chơi** trước đây nằm ở thư mục `games/` đã được tách sang repo riêng [thaonth1502/vuon-tro-choi](https://github.com/thaonth1502/vuon-tro-choi) (private), giữ nguyên lịch sử commit.
