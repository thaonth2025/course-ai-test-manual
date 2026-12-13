# Thiết kế game Sudoku

> Trạng thái: **Đã duyệt và đã làm** (13/12/2026) · Game: `games/sudoku/index.html`
>
> Quyết định ở mục 9: giới hạn 3 lỗi kèm công tắc "Không giới hạn lỗi", báo sai ngay, có chế độ rau củ (mặc định là số), giữ 4 mức độ.
> Game thứ hai trong **Vườn Trò Chơi**, dùng chung giao diện với Vườn Rau Nối Hình (nền xanh lá, ô màu kem, điểm nhấn đỏ cà chua, font Baloo 2 / Be Vietnam Pro).

---

## 1. Luật chơi

- Bàn 9×9, chia thành 9 khối 3×3.
- Điền số 1–9 vào các ô trống sao cho **mỗi hàng, mỗi cột và mỗi khối 3×3 đều có đủ 1–9, không trùng số**.
- Các số có sẵn khi vào game (số đề) không sửa được.
- Mỗi đề chỉ có **đúng một lời giải** (đảm bảo khi sinh đề).
- **Thắng:** điền đúng toàn bộ bàn.
- **Thua:** điền sai quá **3 lần** trong một ván *(cần bạn duyệt, xem mục 9)*.

## 2. Mức độ khó

| Mức | Số ô có sẵn | Gợi ý / ván | Ghi chú |
|---|---|---|---|
| Dễ | 38–42 | 3 | Hầu hết ô chỉ có 1 khả năng, giải thẳng được |
| Vừa | 32–36 | 3 | Cần dùng ghi chú vài chỗ |
| Khó | 27–31 | 2 | Cần loại trừ theo hàng/cột/khối |
| Rất khó | 23–26 | 1 | Nhiều ô phải thử bằng ghi chú |

Độ khó được tính theo **số ô có sẵn**. Cách này đơn giản và đủ dùng, nhưng hai đề cùng mức đôi khi khó dễ khác nhau. Nếu muốn chuẩn hơn thì đánh giá theo kỹ thuật giải cần dùng; việc đó tốn công hơn khá nhiều, để giai đoạn sau.

## 3. Đồng hồ và kỷ lục

- Đồng hồ **chạy xuôi** từ lúc điền ô đầu tiên, giống Vườn Rau. Không giới hạn thời gian.
- Tạm dừng hoặc chuyển tab: đồng hồ dừng, bàn bị che.
- **Kỷ lục = thời gian nhanh nhất** của từng mức độ, lưu trên trình duyệt. Sudoku không cần tính điểm: giải được là xong, chỉ so tốc độ.
- Ván dùng gợi ý vẫn được tính kỷ lục, nhưng bảng thắng ghi rõ "dùng 2 gợi ý".

## 4. Thao tác

| Thao tác | Chuột / chạm | Bàn phím |
|---|---|---|
| Chọn ô | Chạm vào ô | Phím mũi tên |
| Điền số | Chạm số trên bàn phím số bên dưới | Phím 1–9 |
| Xoá số | Nút xoá | Backspace / Delete / 0 |
| Bật/tắt ghi chú | Nút bút chì | Phím N |
| Hoàn tác | Nút hoàn tác | Ctrl/Cmd + Z |

**Chế độ ghi chú (bút chì):** khi bật, chạm số sẽ ghi số nhỏ vào góc ô (tối đa 9 số nhỏ dạng lưới 3×3). Khi điền một số chính thức, game tự xoá ghi chú trùng số đó ở cùng hàng, cột, khối.

## 5. Hỗ trợ hiển thị

- Ô đang chọn: nền vàng.
- Hàng, cột, khối của ô đang chọn: nền nhạt hơn.
- Các ô cùng số với ô đang chọn: tô đậm, giúp nhìn số đó đã có ở đâu.
- Số điền sai: chữ đỏ, ô rung nhẹ, tăng bộ đếm lỗi.
- Ô có sẵn (hệ thống điền): nền xanh nhạt, chữ đậm màu mực, ở cả chế độ số và rau củ. Ô người chơi điền: nền kem, chữ xanh lá đậm.
- Bàn phím số hiện **số lần còn lại** của mỗi số (ví dụ số 5 còn 2). Số nào đủ 9 lần thì mờ đi.
- Điền xong một hàng, cột hoặc khối: hiệu ứng sáng lướt qua và tiếng "ting".

## 6. Nút chức năng (dạng icon, nằm trên đầu như Vườn Rau)

| Icon | Chức năng |
|---|---|
| Mũi tên vòng ngược | Hoàn tác |
| Cục tẩy | Xoá số trong ô |
| Bút chì | Bật/tắt ghi chú (sáng lên khi đang bật) |
| Bóng đèn + huy hiệu số | Gợi ý: điền đúng 1 ô đang chọn (hoặc 1 ô ngẫu nhiên nếu chưa chọn) |
| ⏸ / ▶ | Tạm dừng / tiếp tục |
| Mũi tên vòng | Ván mới (hỏi chọn mức độ) |
| Loa | Bật/tắt âm thanh, dùng chung cài đặt với Vườn Rau |

Âm thanh dùng lại bộ âm của Vườn Rau: chọn ô, điền đúng, điền sai, xong hàng/cột/khối, thắng, thua.

## 7. Bố cục màn hình

**Máy tính**
```
┌──────────────────────────────────────────────────────────────┐
│ ← Vườn Trò Chơi   Sudoku         Mức: Vừa  Lỗi: 1/3  Kỷ lục 6:12 │
│ 04:37                  [↶] [⌫] [✎] [💡2] [⏸] [⟳] [🔊]         │
├──────────────────────────────────────────────────────────────┤
│        ┌───────┬───────┬───────┐                              │
│        │ 5 3 · │ · 7 · │ · · · │                              │
│        │ 6 · · │ 1 9 5 │ · · · │      Bàn 9×9 ở giữa,          │
│        │ · 9 8 │ · · · │ · 6 · │      càng to càng tốt         │
│        ├───────┼───────┼───────┤      theo chiều cao màn hình  │
│        │  ...  │  ...  │  ...  │                              │
│        └───────┴───────┴───────┘                              │
│        [1] [2] [3] [4] [5] [6] [7] [8] [9]   ← bàn phím số     │
└──────────────────────────────────────────────────────────────┘
```

**Điện thoại**
```
┌──────────────────────────┐
│ ← Sudoku         04:37   │
│ Vừa · Lỗi 1/3 · KL 6:12  │
│ [↶][⌫][✎][💡][⏸][⟳][🔊]  │
│ ┌──────────────────────┐ │
│ │                      │ │
│ │   Bàn 9×9 vừa khít   │ │
│ │   chiều ngang        │ │
│ │                      │ │
│ └──────────────────────┘ │
│ [1][2][3][4][5][6][7][8][9] │
└──────────────────────────┘
```

**Màn hình chọn mức độ** (hiện khi vào game lần đầu hoặc bấm Ván mới): 4 nút Dễ / Vừa / Khó / Rất khó, mỗi nút ghi kỷ lục của mức đó.

**Bảng kết thúc:**
- Thắng: "Giải xong!", thời gian, số lỗi, số gợi ý đã dùng, có phá kỷ lục không. Nút "Ván mới cùng mức" và "Đổi mức".
- Thua: "Sai quá 3 lần", nút "Chơi lại đề này" (giữ nguyên đề, xoá số đã điền) và "Đề mới".

## 8. Lưu ván đang chơi

Ván đang chơi được lưu trên trình duyệt sau mỗi nước đi. Tắt trang rồi mở lại sẽ chơi tiếp đúng chỗ cũ (đề, số đã điền, ghi chú, thời gian, số lỗi).

## 9. Cần bạn quyết định

1. **Giới hạn lỗi:** sai quá 3 lần thì thua (giống đa số app Sudoku)? Hay không giới hạn, chỉ đếm số lỗi?
   *Đề xuất:* có giới hạn 3 lỗi, và thêm một công tắc "Không giới hạn lỗi" cho người muốn chơi thong thả.
2. **Kiểm tra sai ngay hay không:** báo đỏ ngay khi điền sai (so với lời giải)? Hay chỉ báo khi trùng số với hàng/cột/khối?
   *Đề xuất:* báo ngay. Như vậy mới đếm được "lỗi" và hợp với người mới chơi.
3. **Chế độ rau củ:** thêm tuỳ chọn thay số 1–9 bằng 9 loại rau củ (🍅🥕🌽🍆🥦🍋🍇🍓🥑) cho hợp chủ đề Vườn?
   *Đề xuất:* có, dạng công tắc. Mặc định vẫn là số.
4. **Số mức độ:** 4 mức như bảng ở mục 2 là đủ chưa?

## 10. Ghi chú kỹ thuật

- Một file `games/sudoku/index.html`, không thư viện ngoài, giống Vườn Rau.
- **Sinh đề:** tạo một bàn giải đầy đủ ngẫu nhiên (quay lui), sau đó xoá dần từng ô. Mỗi lần xoá, chạy bộ giải để kiểm tra đề vẫn chỉ có đúng 1 lời giải; nếu ra 2 lời giải thì trả ô đó lại. Mất dưới 1 giây trên điện thoại.
- **Home:** thẻ Sudoku trên `games/index.html` chuyển từ "Sắp ra mắt" sang "Chơi được" và hiện kỷ lục nhanh nhất.
- **Nút quay về Home:** thêm link "← Vườn Trò Chơi" ở góc trên Sudoku và cả Vườn Rau.
- **Deploy Cloudflare:** hiện Worker `vuon-rau-noi-hinh` chỉ chứa một game ở địa chỉ gốc. Để có Home + nhiều game, đề xuất deploy cả thư mục `games/` lên một Worker mới tên `vuon-tro-choi`:
  - `/` → Home
  - `/vuon-rau-noi-hinh/` → Vườn Rau
  - `/sudoku/` → Sudoku

  Link cũ `vuon-rau-noi-hinh.thaonth1502.workers.dev` có thể giữ nguyên hoặc gỡ.
