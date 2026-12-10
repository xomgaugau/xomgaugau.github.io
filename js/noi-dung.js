/* =====================================================================
   NỘI DUNG HAY THAY ĐỔI CỦA WEBSITE XÓM GÂU GÂU
   ---------------------------------------------------------------------
   Sửa trực tiếp file này trên GitHub (bấm biểu tượng cây bút), rồi bấm
   "Commit changes". Website tự cập nhật sau khoảng 1–2 phút.

   Quy tắc: mỗi mục nằm trong { ... }, các mục cách nhau bằng dấu phẩy.
   Dòng bắt đầu bằng // là ghi chú, website bỏ qua. Muốn bật một mục mẫu,
   xoá hai dấu // ở đầu dòng và sửa chữ bên trong dấu " ".
   ===================================================================== */


/* 1. CÁC CON SỐ NỔI BẬT (Trang chủ + Về Xóm)
      Chỉ hiện những số đã có. Khi có số thật, xoá // và sửa số. */
const SO_LIEU = [
  { so: "2022", chu: "năm thành lập trung tâm" },
  { so: "100+", chu: "chú chó đang được chăm sóc tại Xóm" },
  // { so: "50+", chu: "bé đã tìm được gia đình mới" },
  // { so: "20+", chu: "tình nguyện viên đồng hành" },
];


/* 2. HÀNH TRÌNH ĐỔI THAY – ẢNH TRƯỚC VÀ SAU (trang Về Xóm)
      Đưa ảnh vào thư mục images/ rồi ghi đúng tên file ở đây. */
const TRUOC_SAU = [
  { ten: "", truoc: "images/truoc-sau-1-truoc.jpg", sau: "images/truoc-sau-1-sau.jpg", chuyen: "" },
  { ten: "", truoc: "images/truoc-sau-2-truoc.jpg", sau: "images/truoc-sau-2-sau.jpg", chuyen: "" },
  // {
  //   ten: "Tên bé",
  //   truoc: "images/truoc-sau-1-truoc.jpg",
  //   sau: "images/truoc-sau-1-sau.jpg",
  //   chuyen: "Về Xóm tháng .../20... khi ... Hiện tại: đã khỏe mạnh, ..."
  // },
];


/* 3. CÁC BÉ ĐANG CHỜ NHÀ (trang Nhận nuôi)
      Cách A (khuyên dùng – chị Huyền tự sửa trên điện thoại):
        dán link nhúng Google Slides vào SLIDES_NHUNG.
        (Google Slides > Tệp > Chia sẻ > Xuất bản lên web > Nhúng > copy
         phần link trong src="...")
      Cách B: để SLIDES_NHUNG trống và điền danh sách CAC_BE bên dưới. */
const SLIDES_NHUNG = "";

const CAC_BE = [
  { ten: "XGG-105", anh: "images/be-1.jpg", thong_tin: "", tinh_cach: "" },
  { ten: "XGG-098", anh: "images/be-2.jpg", thong_tin: "", tinh_cach: "" },
  { ten: "XGG-106", anh: "images/be-3.jpg", thong_tin: "", tinh_cach: "" },
  { ten: "XGG-100", anh: "images/be-4.jpg", thong_tin: "", tinh_cach: "" },
  { ten: "XGG-099", anh: "images/be-5.jpg", thong_tin: "", tinh_cach: "" },
  { ten: "XGG-107", anh: "images/be-6.jpg", thong_tin: "", tinh_cach: "" },
  { ten: "XGG-101", anh: "images/be-7.jpg", thong_tin: "", tinh_cach: "" },
  { ten: "XGG-102", anh: "images/be-8.jpg", thong_tin: "", tinh_cach: "" },
  // { ten: "Tên bé", anh: "images/be-1.jpg", thong_tin: "Đực · 1 tuổi", tinh_cach: "Hiền, thích được vuốt ve" },
];
