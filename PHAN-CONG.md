# Phân công file theo người

Ghép 3 thư mục SV1, SV2, SV3 vào cùng một thư mục (copy đè lên nhau, không trùng file) sẽ ra dự án chạy được: `python -m http.server 8000`.

## SV1 — Khách + Học sinh

- `assets/dien-bien-phu.png`
- `css/p02-sv1-hero-thu-vien.css`
- `css/p04-sv1-quiz.css`
- `css/p07-sv1-auth-cu.css`
- `css/p09-sv1-dangnhap-tongquan-hoso.css`
- `css/p13-sv1-quiz-bai.css`
- `css/p15-sv1-sotay-tranh.css`
- `css/p18-sv1-baihoc-exp.css`
- `css/p20-sv1-baihoc-thanhexp.css`
- `js/data10.js`
- `js/data12.js`
- `js/gamify.js`
- `js/quizgen.js`
- `js/store.student.js`
- `js/ui.js`
- `js/views.paintings.js`
- `js/views.public.js`
- `js/views.shared.js`

## SV2 — Giáo viên

- `css/p03-sv2-dong-chay.css`
- `css/p05-sv2-bang-thongke.css`
- `css/p10-sv2-dongchay-nhanqua.css`
- `css/p12-sv2-ds-hocsinh-lop.css`
- `css/p14-sv2-flashcard-vongquay.css`
- `css/p16-sv2-kesach-trochoi.css`
- `js/app.js`
- `js/art.js`
- `js/contrib.js`
- `js/data11.js`
- `js/grants.js`
- `js/perm.js`
- `js/store.teacher.js`
- `js/views.extra.js`
- `js/views.lesson-editor.js`
- `js/views.manage.js`
- `js/views.painting-editor.js`
- `js/views.teacher.js`
- `js/views.timelinegame.js`
- `js/views.topics.js`

## SV3 — Quản trị + Khám phá nội dung + Trang hệ thống (giữ index.html, style.css, README, package.json)

- `README.md`
- `css/p01-sv3-co-so-bo-cuc.css`
- `css/p06-sv3-timeline-mini.css`
- `css/p08-sv3-tienich-responsive.css`
- `css/p11-sv3-quantri.css`
- `css/p17-sv3-khac-nhanvat-dongthoigian.css`
- `css/p19-sv3-hosonhanvat-timelinevn.css`
- `css/p21-sv3-tuongphan-nentoi.css`
- `css/p22-sv3-trang-he-thong.css`
- `css/style.css`
- `index.html`
- `js/data.extra.js`
- `js/data.more.js`
- `js/store.api.js`
- `js/store.content.js`
- `js/store.core.js`
- `js/system.core.js`
- `js/views.admin.js`
- `js/views.guide.js`
- `js/views.more.js`
- `js/views.system.js`
- `package.json`

## Thứ tự nạp

- `store.core.js` nạp đầu, `store.api.js` nạp cuối trong nhóm `store.*`; `system.core.js` nạp sau `store.api.js`; `views.system.js` nạp sau `views.public.js`; `app.js` nạp cuối cùng.
- `app.js` (SV2) gọi các móc `SV.system.route / notFound / forbidden / headerBell / menuItems / GUARD` do SV3 cung cấp.
- CSS: `css/style.css` (SV3) `@import` các file `pNN-*.css` theo đúng thứ tự cascade; thêm CSS mới ở cuối file `pNN` của mình, đừng đổi thứ tự import.
- Dữ liệu mẫu (`seed`) nằm trong `store.core.js` (SV3 giữ).
- Tư liệu và nhân vật lịch sử chỉ đọc trong trang, không có liên kết ra ngoài.
