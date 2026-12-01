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

// LIÊN HỆ — hiện ở menu trên cùng ("Liên hệ") và cuối trang. Email này CÔNG KHAI (user 12-01).
// mxh: mạng xã hội của kênh — loai "facebook" | "tiktok" (logo tự vẽ), tk (tên tài khoản), mo (1 câu mô tả), link. link: "" thì ẩn.
window.LIENHE = {
  email: "legendmemvn@gmail.com",
  loiMoi: "Hợp tác, quảng cáo, góp ý skill hay cần hỗ trợ cài đặt: gửi email cho Lab.",
  mxh: [
    { loai: "facebook", tk: "Đông Hoàng AI LAB", mo: "Reel skill mới mỗi ngày. Nhắn tin Page để hỏi cách cài, góp ý.",
      link: "https://www.facebook.com/profile.php?id=61596949381926" },
    { loai: "youtube", tk: "@donghoangailab", mo: "Video hướng dẫn cài và dùng skill Claude Code, xem bản đầy đủ. Đăng ký để nhận video mới.",
      link: "https://www.youtube.com/@donghoangailab" },
    { loai: "tiktok", tk: "@donghoang.90", mo: "Video ngắn mẹo AI, Claude Code cho người mới. Theo dõi để không lỡ video mới.",
      link: "https://www.tiktok.com/@donghoang.90" }
  ]
};

// SLIDE NGANG ĐẦU TRANG — thay cho dòng chữ lớn (user 12-01). Tự chuyển mỗi `giay` giây, rê chuột vào thì dừng.
// chuChim: chữ chìm phía sau. Mỗi công cụ: ten, la (1 dòng là gì), dung [3 việc làm được], mien (gói miễn phí), link, ky (chữ to trên biểu tượng), mau [2 màu].
window.SLIDE = {
  tieuDe: "5 công cụ AI thông dụng nhất", chuChim: "DÀNH CHO NGƯỜI MỚI", giay: 5,
  cac: [
    { ten: "Claude", la: "Trợ lý AI viết, phân tích tài liệu và lập trình", ky: "C", mau: ["#ff8a4c", "#ff3dd8"],
      dung: ["Viết bài, email, kịch bản video", "Đọc file PDF dài rồi tóm tắt", "Cài thêm skill bằng Claude Code"],
      mien: "Có gói miễn phí", link: "https://claude.ai" },
    { ten: "ChatGPT", la: "Trợ lý AI phổ biến nhất, hỏi gì đáp nấy", ky: "G", mau: ["#3ef0a5", "#00a6c4"],
      dung: ["Hỏi đáp, giải thích kiến thức", "Lên ý tưởng nội dung", "Tạo ảnh từ mô tả"],
      mien: "Có gói miễn phí", link: "https://chatgpt.com" },
    { ten: "Gemini", la: "AI của Google, gắn với Gmail, Docs, YouTube", ky: "G", mau: ["#4c8dff", "#7b5cff"],
      dung: ["Tóm tắt video YouTube", "Soạn email ngay trong Gmail", "Tìm thông tin mới trên mạng"],
      mien: "Có gói miễn phí", link: "https://gemini.google.com" },
    { ten: "NotebookLM", la: "Biến tài liệu của bạn thành sổ học thông minh", ky: "N", mau: ["#ffd75a", "#ff8a4c"],
      dung: ["Hỏi đáp chỉ dựa trên tài liệu bạn đưa", "Tạo podcast tóm tắt bằng giọng nói", "Làm thẻ ôn tập, câu hỏi kiểm tra"],
      mien: "Miễn phí", link: "https://notebooklm.google.com" },
    { ten: "Canva", la: "Thiết kế ảnh, slide, video bằng AI, kéo thả là xong", ky: "C", mau: ["#00e5ff", "#7b5cff"],
      dung: ["Làm ảnh bìa, banner, thumbnail", "Tạo slide thuyết trình nhanh", "Xoá nền, viết chữ bằng Magic Studio"],
      mien: "Có gói miễn phí", link: "https://www.canva.com" }
  ]
};

// KHUNG GIỚI THIỆU SÁCH tự hiện khi vào web (user 12-01). bat: false để tắt.
// sach: số thứ tự cuốn trong window.SACH bên dưới (đếm từ 1). giay: hiện sau mấy giây. Hiện MỖI lần vào trang.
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
