// MENU TRÊN CÙNG của web — SỬA TAY TỰ DO (lưu file là web đổi theo).
// Mỗi nhóm: ten (chữ trên menu), mo (1 dòng mô tả trong danh sách xổ xuống),
//   skill: [id skill, theo thứ tự muốn hiện]  — id xem trong skills.json
//   nhom:  [tên "nhom" của skill]  — skill MỚI do bot thêm có nhóm này sẽ TỰ vào menu, không cần sửa file.
// Skill không thuộc nhóm nào vẫn hiện trong Kho skill bên dưới.
window.MENU = [
  {
    ten: "Skill edit",
    mo: "Làm video, giọng đọc, slide, chấm điểm video",
    skill: ["watch", "cit-voice-studio", "papertrails", "claude-youtube", "interactive-web-slides"],
    nhom: ["Làm kênh", "Làm video", "Giọng nói", "Trình bày"]
  },
  {
    ten: "Skill hệ thống",
    mo: "Mở rộng Claude Code: tìm skill, đội agent, điều khiển phần mềm, đọc dữ liệu dự án",
    skill: ["skills", "agency-agents", "cli-anything", "graphify"],
    nhom: ["Claude Code", "Hệ thống"]
  },
  {
    ten: "Skill lập trình",
    mo: "Dựng lại app, nhân bản giao diện",
    skill: ["craft-anything", "replica-skill"],
    nhom: ["Lập trình"]
  }
];

// KHUNG GIỚI THIỆU SÁCH tự hiện khi vào web (user 12-01). bat: false để tắt.
// sach: số thứ tự cuốn trong window.SACH bên dưới (đếm từ 1). giay: hiện sau mấy giây. Mỗi người xem chỉ thấy 1 lần/ngày.
window.POPUP = { bat: true, sach: 4, giay: 1.5, tieuDe: "Sách Lab khuyên đọc" };

// SÁCH KHUYÊN ĐỌC — sách của kênh (user chọn 12-01), link Shopee tiếp thị của kênh.
// Mỗi cuốn: ảnh img/sach/<số>.jpg (gốc ở D:\sach\claude\<số>.jpg) đi ĐÚNG với link cùng số. link: "" thì không hiện nút.
// nam: "" thì không hiện năm. mau: 2 màu bìa tự vẽ khi không có ảnh.
window.SACH = [
  { ten: "21 ngày thực chiến Claude", phu: "Từ bắt đầu đến master AI", tacGia: "Weupbook", nam: "",
    tom: "Hướng dẫn chi tiết dùng Claude trong 21 ngày, từ những bước đầu tiên tới làm chủ AI vào việc thật.",
    link: "https://s.shopee.vn/1CNrBEJAZ", anh: "img/sach/1.jpg" },
  { ten: "Hướng dẫn giáo viên sử dụng AI", phu: "Soạn bài tập, đề kiểm tra", tacGia: "Weupbook", nam: "",
    tom: "Dùng AI soạn bài tập, ra đề kiểm tra và giao bài tập tự động cho học sinh.",
    link: "https://s.shopee.vn/7pvFBbKF9H", anh: "img/sach/2.jpg" },
  { ten: "Hướng dẫn giáo viên sử dụng AI (kèm quà)", phu: "Sách + tặng 5 ebook", tacGia: "Weupbook", nam: "",
    tom: "Cùng cuốn sách cho giáo viên, mua ở link này được tặng kèm 5 ebook.",
    link: "https://s.shopee.vn/1qe22bxG0H", anh: "img/sach/3.jpg" },
  { ten: "Kiếm tiền bằng Claude AI", phu: "Claude For Dummies", tacGia: "Stephanie Diamond · 1980 Books dịch", nam: "",
    tom: "Cài đặt Claude, viết prompt, Deep Research, Projects và Artifacts, Claude Code để làm phần mềm, website và tự động hoá công việc.",
    link: "https://s.shopee.vn/3B9Pd4rVCi", anh: "img/sach/4.jpg" },
  { ten: "Khởi nghiệp có chiêu, kiếm tiền có đạo", phu: "", tacGia: "Tôn Ngọc Trung", nam: "",
    tom: "Cẩm nang khởi nghiệp và xây dựng tư duy kinh doanh, minh hoạ sinh động.",
    link: "https://s.shopee.vn/1BOLFQOyO3", anh: "img/sach/5.jpg" }
];
