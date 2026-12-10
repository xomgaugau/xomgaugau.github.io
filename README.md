# Website Xóm Gâu Gâu

Website tĩnh (HTML + CSS), chạy miễn phí trên GitHub Pages. Không cần cài gì.

## Cấu trúc
| Thư mục / file | Nội dung |
|---|---|
| `index.html` | Trang chủ |
| `ve-xom.html` | Về Xóm |
| `nhan-nuoi.html` | Nhận nuôi |
| `tinh-nguyen.html` | Tình nguyện |
| `lien-he.html` | Liên hệ & Ủng hộ |
| `css/style.css` | Màu, chữ, bố cục chung (khớp bộ style XGG trong Figma) |
| `js/noi-dung.js` | **Nội dung hay thay đổi**: con số nổi bật, ảnh trước–sau, các bé chờ nhà |
| `js/main.js` | Menu, hiển thị nội dung – không cần sửa |
| `images/` | Ảnh – xem `images/DANH-SACH-ANH.md` |
| `fonts/` | Font tiêu đề DFVN Darumadrop One (giấy phép OFL 1.1) |

## Đưa website lên mạng (làm 1 lần)
1. Đăng nhập GitHub bằng tài khoản **đứng tên Xóm**, tạo repository tên **`xomgaugau.github.io`** (Public).
2. Bấm **Add file → Upload files**, kéo thả **toàn bộ nội dung** thư mục này (không kéo thư mục ngoài cùng), bấm **Commit changes**.
3. Vào **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, thư mục `/ (root)` → **Save**.
4. Sau 1–2 phút, website chạy tại **https://xomgaugau.github.io**.

## Thêm ảnh sau
**Xuất ảnh từ Figma:** chọn layer ảnh (tên layer có ghi trong `images/DANH-SACH-ANH.md`) → bảng bên phải, mục **Export** → bấm **+** → chọn **JPG**, cỡ **2x** → **Export**. Với ảnh nền hero nằm trong khung "1 · Hero", hãy dùng file ảnh gốc (khung đó có chữ đè lên).

Đổi tên ảnh đúng theo `images/DANH-SACH-ANH.md` → vào thư mục `images` trên GitHub → **Add file → Upload files** → **Commit changes**. Ảnh chưa có sẽ hiện ô màu kem có dấu chân.

## Sửa nội dung thường xuyên
Mở `js/noi-dung.js` trên GitHub → bấm biểu tượng cây bút → sửa theo hướng dẫn trong file → **Commit changes**.

## Việc còn cần điền
- Link Facebook và TikTok của Xóm: tìm `href="#"` trong 5 file `.html` (footer và nút "Facebook Xóm" ở phần đầu các trang) và thay bằng link thật.
