# Software Requirements Specification (SRS)
## Module: Admin Login — Active eCommerce CMS

**Hệ thống:** Active eCommerce CMS (Anh Tester Demo)
**URL:** https://cms.anhtester.com/admin
**Phiên bản tài liệu:** 2.0 (đã kiểm chứng trực tiếp bằng automation)
**Ngày tạo:** 2026-10-25
**Người soạn:** Claude Code (theo yêu cầu của habtt22@fpt.com)
**Tài khoản dùng để kiểm thử:** `admin@example.com` / `123456` (role hiển thị: "Admin Example" — staff)

> **Nguồn thông tin:** Tài liệu này được soạn dựa trên việc **đăng nhập và thao tác thực tế** trên hệ thống bằng Playwright (trình duyệt Chromium tự động hóa), bao gồm: quan sát DOM/form, thử các kịch bản sai (sai mật khẩu, bỏ trống trường, brute-force), kiểm tra cookie phiên, kiểm tra logout và kiểm soát truy cập. Các mục không thể kiểm chứng được (do giới hạn về quyền hoặc không có hộp thư email thật để nhận link reset mật khẩu) vẫn được đánh dấu **[Cần xác minh]**.

---

## 1. Giới thiệu

### 1.1 Mục đích
Tài liệu đặc tả yêu cầu phần mềm (SRS) này mô tả các yêu cầu chức năng và phi chức năng của **module Đăng nhập (Login)** dành cho khu vực quản trị (Admin Panel) của hệ thống Active eCommerce CMS, phục vụ cho việc phát triển, kiểm thử và bảo trì.

### 1.2 Phạm vi
Module Login bao gồm các luồng:
- Đăng nhập quản trị viên bằng email/password
- Tính năng "Remember Me" (ghi nhớ đăng nhập)
- Quên mật khẩu / đặt lại mật khẩu (Forgot Password / Reset Password)
- Đăng xuất (Logout)
- Giới hạn số lần đăng nhập sai (throttle/brute-force protection)
- Quản lý phiên đăng nhập (Session) và kiểm soát truy cập trái phép

Phạm vi **không bao gồm**: đăng ký tài khoản admin, phân quyền vai trò chi tiết (roles/permissions), đăng nhập mạng xã hội (không phát hiện trên UI).

### 1.3 Đối tượng sử dụng
- Quản trị viên hệ thống (Super Admin)
- Nhân viên được cấp quyền truy cập trang quản trị (Staff/Employee) — tài khoản test thuộc nhóm này

### 1.4 Định nghĩa, từ viết tắt
| Thuật ngữ | Giải thích |
|---|---|
| CMS | Content Management System |
| SRS | Software Requirements Specification |
| CSRF | Cross-Site Request Forgery |
| Session | Phiên làm việc được server lưu trữ sau khi đăng nhập thành công |
| Throttle | Cơ chế giới hạn tần suất hành động (ở đây là giới hạn số lần đăng nhập sai) |

### 1.5 Tài liệu tham khảo
- Trang đăng nhập: https://cms.anhtester.com/admin (form POST tới `/login`)
- Trang quên mật khẩu: https://cms.anhtester.com/password/reset
- Logout: https://cms.anhtester.com/logout

---

## 2. Mô tả tổng quan

### 2.1 Bối cảnh sản phẩm
Active eCommerce CMS là hệ thống quản lý bán hàng đa người dùng (multi-vendor), xây dựng trên nền tảng Laravel (PHP). Trang `/admin` là cổng vào duy nhất dành cho quản trị viên để truy cập các chức năng quản trị (Dashboard, POS, Products, Sales, Customers, Sellers, Reports, Blog System, Marketing, Support...).

### 2.2 Giao diện trang Login (đã kiểm chứng)
| Thành phần | Mô tả |
|---|---|
| Tiêu đề trang (browser title) | "Active eCommerce CMS \| Anh Tester Demo" |
| Tiêu đề chính | "Welcome to Active eCommerce CMS" |
| Trường Email | `input#email`, `type="email"`, `name="email"`, placeholder **"Email"**, bắt buộc (`required`) |
| Trường Password | `input#password`, `type="password"`, `name="password"`, placeholder **"Password"**, bắt buộc (`required`) |
| Checkbox | `input#remember`, `name="remember"` — "Remember Me" |
| CSRF token | `input[name="_token"]` (hidden) |
| Liên kết | "Forgot password ?" → `/password/reset` |
| Nút hành động | "Login" (submit, `method="post"`, `action="https://cms.anhtester.com/login"`) |

### 2.3 Giao diện trang Forgot Password (quan sát thực tế)
| Thành phần | Mô tả |
|---|---|
| Tiêu đề | "Forgot password?" |
| Hướng dẫn | "Enter your email address to recover your password." |
| Trường nhập | Email address |
| Nút hành động | "Send Password Reset Link" |
| Liên kết | "Back to Login" |

### 2.4 Kết quả sau khi đăng nhập thành công (đã kiểm chứng)
- URL sau khi login: `https://cms.anhtester.com/admin` (chính là trang Dashboard).
- Dashboard hiển thị sidebar với các module: Dashboard, POS System, Products, Sales, Customers, Sellers, Uploaded Files, Reports, Blog System, Marketing, Support, Offline Payment System.
- Góc trên bên phải hiển thị tên tài khoản đã đăng nhập ("Admin Example", vai trò "staff") và menu dropdown (trong đó có liên kết **Logout** → `https://cms.anhtester.com/logout`, class `dropdown-item`).

### 2.5 Giả định và ràng buộc
- Hệ thống sử dụng xác thực theo session (Laravel session-based auth), cookie chính: `active_ecommerce_cms_session` (HttpOnly, Secure, SameSite=Lax).
- Có cookie `XSRF-TOKEN` (không HttpOnly, Secure, SameSite=Lax) phục vụ bảo vệ CSRF cho các request AJAX.
- Mật khẩu được giả định lưu trữ dưới dạng hash một chiều (không kiểm chứng trực tiếp được vì không truy cập được database).

---

## 3. Yêu cầu chức năng (Functional Requirements)

### FR-01: Đăng nhập quản trị viên
| ID | Yêu cầu | Trạng thái kiểm chứng |
|---|---|---|
| FR-01.1 | Hệ thống phải hiển thị form đăng nhập gồm 2 trường bắt buộc: Email và Password. | ✅ Đã xác minh |
| FR-01.2 | Trường Email phải có `type="email"` và thuộc tính `required`; trình duyệt chặn submit nếu bỏ trống hoặc sai định dạng (validation HTML5 phía client), thông báo mặc định của trình duyệt: *"Please fill out this field."* | ✅ Đã xác minh |
| FR-01.3 | Trường Password phải có thuộc tính `required`; trình duyệt chặn submit nếu để trống. | ✅ Đã xác minh |
| FR-01.4 | Khi Email và Password hợp lệ và khớp với tài khoản tồn tại, hệ thống tạo phiên đăng nhập (set cookie session) và chuyển hướng đến Dashboard quản trị tại `https://cms.anhtester.com/admin`. | ✅ Đã xác minh |
| FR-01.5 | Khi sai Email hoặc Password, hệ thống chuyển hướng về `https://cms.anhtester.com/login` và hiển thị thông báo lỗi: **"Invalid login credentials"**. Thông báo không phân biệt rõ là sai email hay sai mật khẩu (không lộ thông tin tài khoản có tồn tại hay không). | ✅ Đã xác minh |
| FR-01.6 | Password nhập vào được ẩn bằng input `type="password"` (hiển thị dấu chấm), không phát hiện icon show/hide password trên form. | ✅ Đã xác minh |
| FR-01.7 | Kết nối sử dụng HTTPS; mật khẩu không bị log ra URL (gửi qua POST body). | ✅ Đã xác minh (kiểm tra qua network) |
| FR-01.8 | Form đăng nhập được bảo vệ bằng CSRF token (`_token` hidden input trong form `/login`). | ✅ Đã xác minh |

### FR-02: Remember Me (Ghi nhớ đăng nhập)
| ID | Yêu cầu | Trạng thái kiểm chứng |
|---|---|---|
| FR-02.1 | Hệ thống cung cấp checkbox "Remember Me" trên form đăng nhập, mặc định không được chọn. | ✅ Đã xác minh |
| FR-02.2 | Khi checkbox được chọn và đăng nhập thành công, hệ thống set thêm cookie dạng `remember_web_<hash>` với thời hạn kéo dài hơn nhiều so với cookie session mặc định (chênh lệch đo được ~400 ngày so với thời điểm hết hạn của session cookie trong cùng phiên test) — tức phiên đăng nhập được duy trì lâu dài qua các lần đóng/mở trình duyệt. | ✅ Đã xác minh (giá trị tuyệt đối có thể thay đổi theo cấu hình server, khuyến nghị đo lại định kỳ) |
| FR-02.3 | Khi không chọn "Remember Me", chỉ có cookie `active_ecommerce_cms_session` (không có cookie remember), phiên sẽ hết hạn theo thời gian sống mặc định của session. | ✅ Đã xác minh (không thấy cookie `remember_web_*` khi không tick) |

### FR-03: Quên mật khẩu (Forgot Password)
| ID | Yêu cầu | Trạng thái kiểm chứng |
|---|---|---|
| FR-03.1 | Người dùng truy cập chức năng quên mật khẩu qua liên kết "Forgot password ?" trên trang Login, điều hướng tới `/password/reset`. | ✅ Đã xác minh |
| FR-03.2 | Trang Forgot Password yêu cầu nhập địa chỉ Email đã đăng ký. | ✅ Đã xác minh (quan sát UI) |
| FR-03.3 | Hệ thống validate định dạng email hợp lệ trước khi submit. | ⚠️ **[Cần xác minh]** — chưa submit thử với email sai định dạng |
| FR-03.4 | Khi submit với email tồn tại, hệ thống gửi email chứa liên kết đặt lại mật khẩu. | ⚠️ **[Cần xác minh]** — không có hộp thư thật để kiểm tra việc nhận email |
| FR-03.5 | Khi submit với email không tồn tại, cần xác định rõ thông báo trả về (tránh lộ thông tin tài khoản). | ⚠️ **[Cần xác minh]** |
| FR-03.6 | Liên kết đặt lại mật khẩu có thời hạn sử dụng và chỉ dùng được một lần (hành vi mặc định của Laravel `Password::sendResetLink`). | ⚠️ **[Cần xác minh]** — suy luận theo framework, chưa test trực tiếp |
| FR-03.7 | Người dùng có thể quay lại trang Login qua liên kết "Back to Login". | ✅ Đã xác minh (quan sát UI) |

### FR-04: Đặt lại mật khẩu (Reset Password)
> **[Cần xác minh]** — Không thể kiểm thử đầy đủ luồng này vì cần có liên kết reset hợp lệ gửi qua email thật, trong khi môi trường test không có hộp thư truy cập được.

| ID | Yêu cầu |
|---|---|
| FR-04.1 | Khi truy cập liên kết đặt lại mật khẩu hợp lệ từ email, hệ thống hiển thị form nhập mật khẩu mới và xác nhận mật khẩu mới. |
| FR-04.2 | Mật khẩu mới và xác nhận mật khẩu phải khớp nhau. |
| FR-04.3 | Mật khẩu mới phải tuân thủ chính sách độ mạnh tối thiểu (mặc định Laravel: tối thiểu 8 ký tự — cần xác minh lại cấu hình thực tế của hệ thống này). |
| FR-04.4 | Sau khi đặt lại mật khẩu thành công, liên kết reset bị vô hiệu hóa và người dùng được chuyển về trang Login. |

### FR-05: Đăng xuất (Logout)
| ID | Yêu cầu | Trạng thái kiểm chứng |
|---|---|---|
| FR-05.1 | Người dùng đã đăng nhập có chức năng Logout, truy cập qua dropdown tên tài khoản (góc trên phải) → liên kết "Logout" (`https://cms.anhtester.com/logout`). | ✅ Đã xác minh |
| FR-05.2 | Khi Logout, hệ thống hủy phiên hiện tại: giá trị cookie `active_ecommerce_cms_session` được cấp mới (session ID thay đổi) sau khi đăng nhập lại. | ✅ Đã xác minh |
| FR-05.3 | Sau khi Logout, truy cập lại các URL quản trị trước đó (ví dụ `/admin/products/create`) sẽ bị chuyển hướng về trang Login thay vì hiển thị nội dung trang. | ✅ Đã xác minh |

### FR-06: Kiểm soát truy cập trái phép
| ID | Yêu cầu | Trạng thái kiểm chứng |
|---|---|---|
| FR-06.1 | Người dùng chưa đăng nhập (chưa có session hợp lệ) cố truy cập trực tiếp một URL quản trị được bảo vệ (ví dụ `/admin/products/create`) phải bị chuyển hướng về `https://cms.anhtester.com/login`. | ✅ Đã xác minh bằng context trình duyệt hoàn toàn mới (0 cookie) |
| FR-06.2 | Phiên đăng nhập hết hạn phải buộc người dùng đăng nhập lại khi thực hiện hành động tiếp theo. | ⚠️ **[Cần xác minh]** — chưa đo được thời gian timeout tuyệt đối của session (cần chờ hết hạn thực tế hoặc kiểm tra cấu hình `session.lifetime` phía server) |

### FR-07: Giới hạn số lần đăng nhập sai (Throttle / Brute-force protection)
| ID | Yêu cầu | Trạng thái kiểm chứng |
|---|---|---|
| FR-07.1 | Sau **5 lần đăng nhập sai liên tiếp** với cùng một tài khoản (trong cùng khoảng thời gian), hệ thống khóa tạm thời việc đăng nhập và hiển thị thông báo: **"Too many login attempts. Please try again in N seconds."** (N là số giây còn lại, ví dụ đo được "49 seconds"). | ✅ Đã xác minh trực tiếp (gửi 6 request sai liên tiếp — 5 lần đầu báo "Invalid login credentials", lần thứ 6 bị khóa) |
| FR-07.2 | Thời gian khóa giảm dần theo thời gian thực tế (đếm ngược số giây còn lại), phù hợp với cơ chế `ThrottlesLogins` mặc định của Laravel. | ✅ Phù hợp quan sát; chưa đo chính xác tổng thời gian khóa tối đa |

---

## 4. Yêu cầu phi chức năng (Non-Functional Requirements)

| ID | Hạng mục | Yêu cầu | Trạng thái |
|---|---|---|---|
| NFR-01 | Bảo mật | Toàn bộ giao tiếp phải qua HTTPS. | ✅ Đã xác minh |
| NFR-02 | Bảo mật | Mật khẩu lưu trữ phải được băm (hash) bằng thuật toán an toàn, không lưu plaintext. | ⚠️ Giả định theo chuẩn Laravel, không kiểm chứng trực tiếp được |
| NFR-03 | Bảo mật | Form login phải chống CSRF (có `_token`). | ✅ Đã xác minh |
| NFR-04 | Bảo mật | Có cơ chế giới hạn số lần đăng nhập sai (rate limiting) để chống brute-force. | ✅ Đã xác minh — khóa sau 5 lần sai |
| NFR-05 | Bảo mật | Cookie session phải có thuộc tính `HttpOnly` và `Secure`. | ✅ Đã xác minh (`active_ecommerce_cms_session`: HttpOnly=true, Secure=true, SameSite=Lax) |
| NFR-06 | Hiệu năng | Thời gian phản hồi của hành động đăng nhập không vượt quá 3 giây trong điều kiện mạng bình thường. | ⚠️ Chưa đo định lượng chính thức, quan sát thực tế phản hồi nhanh (<2s) |
| NFR-07 | Khả dụng | Thông báo lỗi phải rõ ràng, không làm mất dữ liệu đã nhập ở các trường khác khi có lỗi. | ⚠️ **[Cần xác minh]** — do validation chủ yếu chặn ở phía client (HTML5 required), trường hợp lỗi "Invalid login credentials" đến từ server thì trường Email có được giữ lại giá trị hay không cần kiểm tra thêm |
| NFR-08 | Tương thích | Trang Login phải hoạt động đúng trên các trình duyệt phổ biến và responsive trên thiết bị di động. | ⚠️ **[Cần xác minh]** — mới test trên Chromium desktop |
| NFR-09 | Khả năng truy cập (Accessibility) | Các trường nhập liệu và nút bấm phải có nhãn hỗ trợ trình đọc màn hình. | ⚠️ **[Cần xác minh]** |

---

## 5. Đặc tả trường dữ liệu (Field Specification)

| Trường | id/name | Bắt buộc | Kiểu dữ liệu | Validation đã xác minh |
|---|---|---|---|---|
| Email | `#email` / `name="email"` | Có | `type="email"` | HTML5 required + kiểm tra định dạng email phía client |
| Password | `#password` / `name="password"` | Có | `type="password"` | HTML5 required |
| Remember Me | `#remember` / `name="remember"` | Không | Checkbox (boolean) | Không validate, mặc định unchecked |
| _token | hidden | — | CSRF token | Sinh tự động mỗi lần load trang |

---

## 6. Thông báo lỗi (Error Messages) — đã xác minh thực tế

| Trường hợp | Thông báo thực tế quan sát được |
|---|---|
| Để trống Email/Password | Chặn bởi trình duyệt (HTML5), không gửi request: *"Please fill out this field."* |
| Sai Email hoặc sai Password | **"Invalid login credentials"** |
| Đăng nhập sai ≥ 5 lần liên tiếp | **"Too many login attempts. Please try again in N seconds."** |
| Tài khoản bị khóa/vô hiệu hóa | **[Cần xác minh]** — tài khoản test không ở trạng thái bị khóa nên chưa quan sát được thông báo này |

---

## 7. Cookie & Session (đã xác minh)

| Cookie | HttpOnly | Secure | SameSite | Ghi chú |
|---|---|---|---|---|
| `active_ecommerce_cms_session` | true | true | Lax | Cookie phiên chính, session ID thay đổi sau mỗi lần login/logout |
| `XSRF-TOKEN` | false | true | Lax | Phục vụ CSRF cho request AJAX (chuẩn Laravel) |
| `remember_web_<hash>` | *(không kiểm tra riêng cờ HttpOnly trong lần đo này — khuyến nghị đo lại)* | — | — | Chỉ xuất hiện khi tick "Remember Me" lúc đăng nhập, thời hạn dài hơn session cookie đáng kể (~400 ngày trong lần đo) |

---

## 8. Tiêu chí chấp nhận (Acceptance Criteria)

1. Đăng nhập thành công với tài khoản hợp lệ → chuyển đến Dashboard tại `/admin`. ✅
2. Đăng nhập sai Email/Password → hiển thị "Invalid login credentials", ở lại `/login`. ✅
3. Bỏ trống Email hoặc Password → form không submit được (chặn HTML5 phía client). ✅
4. Đăng nhập sai 5 lần liên tiếp → lần thứ 6 bị khóa tạm thời với thông báo đếm ngược giây. ✅
5. Chọn "Remember Me" và đăng nhập → cookie `remember_web_*` được tạo với thời hạn dài. ✅
6. Truy cập URL quản trị được bảo vệ khi chưa đăng nhập → bị chuyển hướng về `/login`. ✅
7. Đăng xuất → session bị hủy, không thể truy cập lại trang quản trị cho đến khi đăng nhập lại. ✅
8. Gửi yêu cầu quên mật khẩu với email hợp lệ đã tồn tại → nhận được email chứa liên kết đặt lại mật khẩu. ⚠️ Chưa kiểm chứng (cần hộp thư thật)

---

## 9. Hạn chế của lần kiểm thử này & Khuyến nghị tiếp theo

- **Chưa kiểm chứng:** toàn bộ luồng Forgot/Reset Password thực tế (cần hộp thư email thật để nhận liên kết); hành vi khi tài khoản bị vô hiệu hóa/khóa; thời gian timeout tuyệt đối của session; độ dài chính xác (tính bằng ngày/năm) của remember-cookie; responsive trên mobile; hỗ trợ accessibility (screen reader).
- **Khuyến nghị bảo mật cần kiểm thử thêm:**
  - Thử SQL Injection / XSS trên trường Email, Password.
  - Kiểm tra xem thông báo lỗi "Invalid login credentials" có bị lộ thêm thông tin qua response time (timing attack) giữa trường hợp "email không tồn tại" và "email tồn tại nhưng sai mật khẩu" hay không.
  - Kiểm tra giới hạn throttle có áp dụng theo IP, theo tài khoản, hay cả hai (ảnh hưởng đến rủi ro DoS tài khoản hợp lệ bởi kẻ tấn công biết trước email admin).
  - Kiểm tra cookie `remember_web_*` có cờ `HttpOnly`/`Secure` đầy đủ hay không (đo lại chi tiết).
- Môi trường thực hiện kiểm thử: Playwright + Chromium (headless), thực hiện ngày 2026-10-25.
