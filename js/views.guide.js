/* [SV3] Sử Việt — Hướng dẫn sử dụng & bảng phân quyền (đọc perm.MATRIX). Tách từ views.shared.js */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  function viewGuide(params, user) {
    const role = user ? user.role : 'guest';
    const P = SV.perm;
    const items = role === 'teacher'
      ? [
        ['Lớp học', 'Mỗi lớp khoảng 45 học sinh. Bấm “Xem chi tiết lớp” để biết ai đã nộp, ai quá hạn chưa nộp, điểm quiz và điểm tự luận từng em; bấm tên học sinh để xem hồ sơ và huy hiệu.'],
        ['Thư viện 3 khối', 'Đọc SGK Lịch sử 10 – 11 – 12; thêm, sửa, xóa bài học và quản lý tranh tương tác cuối bài (xóa luôn có hộp xác nhận).'],
        ['Bài tập học sinh', 'Giao bài, đặt hạn nộp, chấm điểm, nhận xét; xem mindmap học sinh đã gửi.'],
        ['Quản lý nội dung', 'Đăng / sửa / xóa tư liệu lịch sử và nhân vật lịch sử, duyệt bài đăng của học sinh lớp mình, tạo topic thảo luận cho lớp được giao và theo dõi huy hiệu.'],
        ['Khác', 'Xem tư liệu, nhân vật, video tư liệu và minigame (flashcard, kéo thả mốc thời gian) như học sinh; giáo viên thêm / sửa / xóa video và flashcard ngay tại đây.']
      ]
      : role === 'admin'
      ? [
        ['Tài khoản / Lớp & mã lớp', 'Quản lý người dùng, lớp học, mã lớp và phân quyền.'],
        ['Nội dung', 'Xem tổng quan nội dung, chọn bài học xem thử cho khách và đặt lại dữ liệu mẫu. Quản trị viên không duyệt hay đăng tư liệu, bài học.'],
        ['Bài tập & lớp học', 'Theo dõi bài giao, tình trạng nộp bài của từng lớp ở chế độ chỉ xem.'],
        ['Nhật ký', 'Xem lịch sử thao tác của hệ thống.']
      ]
      : role === 'student'
      ? [
        ['Thư viện bài học', 'Chỉ mở sách đúng khối lớp của bạn (lớp 10 xem sách 10, lớp 11 xem sách 11, lớp 12 xem sách 12). Mỗi bài có tóm tắt ý chính (năm + sự kiện), diễn biến, kết quả, ý nghĩa và nguồn tham khảo.'],
        ['Đánh dấu đã học', 'Đọc xong bấm “Đánh dấu đã học” để nhận +25 EXP và tính vào tiến độ.'],
        ['Tranh tương tác', 'Ở cuối mỗi bài có nút mở tranh tương tác: bấm các chấm đỏ để trả lời câu hỏi ôn bài.'],
        ['Bài tập của tôi', 'Xem còn mấy ngày đến hạn, bài đã nộp, nhận xét và điểm của giáo viên. Bài đã chấm chỉ xem, không xóa được.'],
        ['Thảo luận', 'Vào các topic giáo viên giao riêng cho lớp bạn để chuẩn bị bài trước. Thảo luận tích cực giúp nhận huy hiệu.'],
        ['Khác', 'Tư liệu lịch sử, nhân vật lịch sử, video tư liệu và minigame. Bạn có thể gửi tư liệu để giáo viên lớp duyệt.']
      ]
      : [
        ['Thư viện bài học', 'Khách xem được một số bài học xem thử; các bài còn lại cần đăng nhập.'],
        ['Dòng thời gian', 'Xem tóm lược các mốc lịch sử Việt Nam đối chiếu với thế giới; chi tiết dành cho tài khoản đã đăng nhập.'],
        ['Khác', 'Đọc các tư liệu lịch sử và nhân vật lịch sử bản demo. Video và minigame cần đăng nhập.'],
        ['Đăng ký / Đăng nhập', 'Có tài khoản để học đúng sách của lớp, nhận EXP, huy hiệu, nộp bài và thảo luận.']
      ];
    const cell = (v) => v === true ? '<span class="yes">✓</span>' : v === false ? '<span class="no">—</span>' : '<span class="cond">' + esc(v) + '</span>';
    const table = '<div class="perm-wrap"><table class="perm-table"><thead><tr><th>Chức năng</th>' +
      P.COLUMNS.map((c) => '<th class="' + (c[0] === role ? 'me' : '') + '">' + c[1] + (c[0] === role ? '<br><small>(bạn)</small>' : '') + '</th>').join('') + '</tr></thead><tbody>' +
      P.MATRIX.map((g) => '<tr class="grp"><td colspan="5">' + esc(g.group) + '</td></tr>' + g.rows.map((r) =>
        '<tr><td>' + esc(r[0]) + '</td>' + P.COLUMNS.map((c, i) => '<td class="' + (c[0] === role ? 'me' : '') + '">' + cell(r[i + 1]) + '</td>').join('') + '</tr>').join('')).join('') +
      '</tbody></table></div>';
    const html = '<div class="wrap">' + U.pageHeader('Hướng dẫn sử dụng', 'Cách dùng Sử Việt',
      'Hướng dẫn nhanh theo vai trò đang đăng nhập (' + (U.roleLabel[role] || 'Khách') + '). Hồ sơ cá nhân, hướng dẫn và đăng xuất nằm trong menu avatar ở góc phải.') +
      '<div class="grid grid-2">' + items.map((it) => U.card('<p class="kicker">Chức năng</p><h3 class="card-title" style="font-size:20px">' + esc(it[0]) + '</h3><p class="muted mt-8" style="line-height:1.8">' + esc(it[1]) + '</p>')).join('') + '</div>' +
      '<h3 class="section-title mt-24">Phân quyền theo vai trò</h3>' + U.card(table) +
      U.card('<p class="kicker">Nguồn tư liệu tham khảo</p><p class="muted" style="line-height:1.8">Ảnh và tư liệu tham khảo từ Bảo tàng Lịch sử Quốc gia, hinhanhlichsu.org và lichsunuocta.vn; nội dung được biên soạn lại để đọc ngay trong trang.</p>', 'mt-24') +
      '</div>';
    return { html, mount() {} };
  }

  SV.views = SV.views || {};
  SV.views.guide = viewGuide;
})();
