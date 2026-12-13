# Thiết kế game Vườn Lớn Lên

> Trạng thái: **Đã duyệt và đã làm** (13/12/2026) · Game: `games/vuon-lon-len/index.html`
>
> Quyết định ở mục 10: hoàn tác 3 lượt mỗi ván, chỉ bàn 4×4, giữ 13 giai đoạn, ô mới 90% hạt / 10% mầm.
> Game thứ ba trong **Vườn Trò Chơi**. Thể loại gộp ô trên bàn 4×4 (dạng "trượt và gộp"), nhưng các con số được thay bằng **các giai đoạn lớn lên của một cái cây**. Giao diện dùng chung với Vườn Rau và Sudoku.

---

## 1. Ý tưởng

Bạn là người làm vườn trên một mảnh đất 4×4. Mỗi lần vuốt, mọi cây trên bàn trượt hết về một phía. **Hai ô cùng giai đoạn chạm nhau sẽ gộp lại và lớn lên một bậc.** Mục tiêu là trồng được **🌳 Cây cổ thụ**.

## 2. Luật chơi

- Đầu ván có 2 ô ngẫu nhiên trên bàn 4×4.
- **Vuốt** (hoặc bấm phím mũi tên) lên, xuống, trái hoặc phải: tất cả ô trượt về hướng đó đến khi chạm tường hoặc chạm ô khác.
- Hai ô **cùng giai đoạn** va vào nhau thì gộp thành **1 ô giai đoạn kế tiếp**. Mỗi ô chỉ gộp **1 lần** trong một lượt vuốt. Ví dụ hàng `🌱 🌱 🌱 🌱` vuốt sang trái thành `🌿 🌿 · ·`.
- Sau mỗi lượt vuốt **có làm bàn thay đổi**, một ô mới mọc ở chỗ trống ngẫu nhiên: **90% là 🫘 Hạt giống, 10% là 🌱 Mầm**.
- Vuốt mà không ô nào di chuyển thì không tính lượt, không mọc ô mới.
- **Thắng:** tạo được 🌳 Cây cổ thụ. Sau đó có thể **chơi tiếp** để lên các bậc cao hơn.
- **Thua:** bàn đầy và không còn hai ô cạnh nhau nào cùng giai đoạn, nên không vuốt được nữa. Lúc này game báo **"Hết chỗ trồng"**.

## 3. Các giai đoạn lớn lên

| Bậc | Ô | Tên | Điểm khi tạo ra | Màu nền ô |
|---|---|---|---|---|
| 1 | 🫘 | Hạt giống | (ô mọc sẵn) | Nâu đất nhạt |
| 2 | 🌱 | Nảy mầm | 4 | Xanh mầm rất nhạt |
| 3 | 🌿 | Cây non | 8 | Xanh lá nhạt |
| 4 | 🪴 | Cây con | 16 | Xanh lá |
| 5 | 🌷 | Nở nụ | 32 | Hồng nhạt |
| 6 | 🌸 | Ra hoa | 64 | Hồng |
| 7 | 🍏 | Quả non | 128 | Xanh chanh |
| 8 | 🍎 | Quả chín | 256 | Đỏ cà chua nhạt |
| 9 | 🧺 | Thu hoạch | 512 | Vàng rơm |
| 10 | 🌲 | Cây trưởng thành | 1.024 | Xanh rừng |
| **11** | **🌳** | **Cây cổ thụ (mục tiêu)** | **2.048** | **Vàng kim, có viền sáng** |
| 12 | 🏡 | Khu vườn | 4.096 | Xanh đậm |
| 13 | 🏞️ | Cánh rừng | 8.192 | Xanh rêu sẫm |

- Mỗi ô hiện **emoji to ở giữa và tên giai đoạn nhỏ ở dưới**, để người mới nhìn là hiểu bậc.
- Màu nền đổi dần theo bậc (đất → lá → hoa → quả → vàng), nhìn lướt cũng biết ô nào "lớn" hơn.

## 4. Điểm và kỷ lục

- Mỗi lần gộp được cộng điểm bằng cột "Điểm khi tạo ra". Ví dụ gộp 2 🌸 thành 🍏 được 128 điểm.
- Thanh trên cùng có 3 ô: **Điểm**, **Kỷ lục** (điểm cao nhất) và **Cây cao nhất** (emoji bậc cao nhất từng đạt).
- Game không có đồng hồ. Đây là game thong thả, chỉ đếm **số lượt vuốt** để hiện ở bảng kết thúc.

## 5. Hành trình lớn lên (bộ sưu tập)

Dưới bàn chơi có một dải 13 ô nhỏ, ứng với 13 giai đoạn:
- Giai đoạn **đã từng đạt** (tính qua mọi ván): hiện màu đầy đủ.
- Giai đoạn **chưa đạt**: hiện bóng xám và dấu "?".
- Lần đầu mở khoá một giai đoạn mới: hiện thông báo "Mở khoá: 🌸 Ra hoa!" kèm âm thanh riêng.

Mục đích: cho người chơi một đích để phấn đấu dài hạn, ngoài điểm số.

## 6. Thao tác

| Thao tác | Điện thoại | Máy tính |
|---|---|---|
| Trượt bàn | Vuốt trên bàn | Phím mũi tên hoặc W A S D; hoặc kéo chuột |
| Hoàn tác | Nút hoàn tác | Ctrl/Cmd + Z |

Khi vuốt trên bàn, trang **không bị cuộn**. Vuốt ra ngoài bàn thì trang cuộn bình thường.

## 7. Nút chức năng (dạng icon, nằm trên đầu như hai game kia)

| Icon | Chức năng |
|---|---|
| Mũi tên vòng ngược + huy hiệu số | **Hoàn tác** lượt vừa đi. Mỗi ván có **3 lượt** *(cần duyệt, xem mục 10)* |
| Mũi tên vòng | Ván mới (hỏi lại nếu đang chơi dở) |
| Loa | Bật/tắt âm thanh, dùng chung cài đặt với hai game kia |

## 8. Hiệu ứng và âm thanh

- **Trượt:** ô lướt đến chỗ mới trong khoảng 0,12 giây.
- **Gộp:** ô mới "nảy" to lên một chút rồi về cỡ cũ.
- **Ô mới mọc:** phóng to từ nhỏ ra, như cây vừa nhú.
- **Âm thanh:**
  - Trượt: tiếng sột soạt nhẹ.
  - Gộp: một nốt nhạc, bậc càng cao thì nốt càng cao.
  - Mở khoá giai đoạn mới: chuỗi 3 nốt.
  - Cây cổ thụ: đoạn nhạc thắng.
  - Hết chỗ trồng: 3 nốt đi xuống.
- Máy bật "giảm chuyển động" thì tắt hiệu ứng trượt và nảy, chỉ đổi ô ngay lập tức.

## 9. Bố cục màn hình

**Máy tính**
```
┌──────────────────────────────────────────────────────────────┐
│ ← Vườn Trò Chơi                  Điểm    Kỷ lục   Cây cao nhất │
│ Vườn Lớn Lên                     1.284   5.920        🍎       │
│                                         [↶3] [⟳] [🔊]          │
├──────────────────────────────────────────────────────────────┤
│              ┌──────┬──────┬──────┬──────┐                    │
│              │  🌱  │      │  🫘  │      │                    │
│              │Nảy mầm│     │ Hạt  │      │                    │
│              ├──────┼──────┼──────┼──────┤                    │
│              │  🌸  │  🌿  │      │  🫘  │   Bàn 4×4 vuông,    │
│              ├──────┼──────┼──────┼──────┤   nền đất nâu nhạt  │
│              │  🍎  │  🪴  │  🌱  │      │                    │
│              ├──────┼──────┼──────┼──────┤                    │
│              │  🧺  │  🌷  │  🌿  │  🌱  │                    │
│              └──────┴──────┴──────┴──────┘                    │
│   Hành trình: 🫘 🌱 🌿 🪴 🌷 🌸 🍏 🍎 🧺 ? ? ? ?               │
└──────────────────────────────────────────────────────────────┘
```

**Điện thoại**
```
┌──────────────────────────┐
│ ← Vườn Trò Chơi          │
│ Vườn Lớn Lên             │
│ Điểm 1.284 · KL 5.920 · 🍎│
│        [↶3] [⟳] [🔊]     │
│ ┌──────────────────────┐ │
│ │                      │ │
│ │   Bàn 4×4 vừa khít   │ │
│ │   chiều ngang        │ │
│ │                      │ │
│ └──────────────────────┘ │
│ 🫘🌱🌿🪴🌷🌸🍏🍎🧺????     │
└──────────────────────────┘
```

**Bảng kết thúc:**
- **Cây cổ thụ:** "Bạn đã trồng được 🌳 Cây cổ thụ!", kèm điểm và số lượt. Hai nút: **"Chơi tiếp"** (giữ bàn, lên tiếp 🏡 🏞️) và **"Ván mới"**.
- **Hết chỗ trồng:** điểm, cây cao nhất ván này, có phá kỷ lục không. Hai nút: **"Hoàn tác"** (nếu còn lượt) và **"Ván mới"**.

Phía dưới trang có phần **"Luật chơi"** và **bảng 13 giai đoạn** như mục 3, giống cách Vườn Rau có bảng "Các màn thay đổi thế nào".

## 10. Cần bạn quyết định

1. **Hoàn tác:** giới hạn **3 lượt mỗi ván**? Hay không cho hoàn tác (khó hơn, đúng chất thể loại), hay không giới hạn?
   *Đề xuất:* 3 lượt. Đủ để sửa một lần vuốt nhầm, nhưng không biến game thành dễ.
2. **Cỡ bàn:** chỉ 4×4, hay thêm lựa chọn **Vườn nhỏ 3×3** (rất khó) và **Vườn rộng 5×5** (dễ, ván dài)?
   *Đề xuất:* bản đầu chỉ làm 4×4 cho gọn. Nếu thấy hay thì thêm cỡ khác sau.
3. **Danh sách giai đoạn:** 13 bậc và emoji ở mục 3 có hợp ý bạn không? Có muốn đổi tên hoặc hình nào không?
4. **Ô mới mọc:** 90% 🫘 Hạt / 10% 🌱 Mầm (tỉ lệ chuẩn của thể loại) có được không?

## 11. Ghi chú kỹ thuật

- Một file `games/vuon-lon-len/index.html`, không thư viện ngoài, giống hai game kia.
- Mỗi ô có mã riêng, nên khi trượt có thể làm hiệu ứng di chuyển mượt (như ô rau trong Vườn Rau).
- **Tự lưu** bàn đang chơi, điểm và số lượt hoàn tác còn lại. Đóng trang mở lại vẫn chơi tiếp.
- **Lưu trên trình duyệt:** điểm kỷ lục, cây cao nhất và các giai đoạn đã mở khoá.
- **Home:** thêm thẻ "Vườn Lớn Lên", hình minh hoạ là bàn 4×4 thu nhỏ, hiện kỷ lục điểm.
- **Deploy:** sau khi xong, deploy lại Worker `vuon-tro-choi`. Game nằm ở `/vuon-lon-len/`.
