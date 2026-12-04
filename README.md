# 🎁 Quà Tặng

Web app cá nhân gợi ý quà cho người thân, bạn bè vào các dịp Christmas, Thanksgiving, New Year, sinh nhật, July 4th. Mở trên điện thoại, không cần cài app.

**Tính năng**
- Lưu danh sách người nhận: quan hệ, tuổi, giới tính, sở thích, ghi chú.
- **Gợi ý nhanh** (miễn phí): chọn tối đa 5 món từ danh sách quà phổ biến ở Mỹ theo tuổi, sở thích, ngân sách, dịp lễ; có lọc "đang hot".
- **Hỏi AI** (miễn phí): mô tả tự do người nhận, app soạn sẵn câu hỏi và mở trong Claude.ai bằng tài khoản Claude của bạn (gói Free cũng dùng được). AI gợi ý 5 món kèm lý do và link mua.
- Mỗi món có link tìm mua ở Amazon, Walmart, Target, Costco, eBay, Etsy, Macy's, Sephora, Ulta, Best Buy… (link tìm kiếm đã lọc theo ngân sách khi cửa hàng hỗ trợ).
- Lưu lịch sử đã tặng gì cho ai, năm nào; lần sau không gợi ý trùng.

Dữ liệu nằm trong Supabase của bạn, chỉ tài khoản của bạn đọc được (Row Level Security). Code công khai không chứa khóa bí mật nào.

---

## Cài đặt (làm 1 lần, khoảng 10 phút, hoàn toàn miễn phí)

GitHub Pages và Supabase gói Free đều không tốn tiền.

### 1. Supabase
1. Vào [supabase.com/dashboard](https://supabase.com/dashboard) → **New project** (gói Free là đủ). Đặt tên `qua-tang`, chọn vùng `East US` hoặc gần bạn.
2. Khi project tạo xong, vào **Project Settings → API Keys**, ghi lại:
   - **Project URL** (dạng `https://abcd1234.supabase.co`) → phần `abcd1234` là **Project ref**
   - **Publishable key** (hoặc *anon public* key)
3. Tạo tài khoản đăng nhập của bạn: **Authentication → Users → Add user → Create new user**, nhập email + mật khẩu, tick *Auto Confirm User*.
4. Khóa đăng ký mới (để chỉ mình bạn dùng): **Authentication → Sign In / Providers** → tắt **Allow new users to sign up** → Save.
5. Tạo access token để GitHub tự cài database và AI: [supabase.com/dashboard/account/tokens](https://supabase.com/dashboard/account/tokens) → **Generate new token** → copy.

### 2. Thêm khóa vào GitHub
Repo này → **Settings → Secrets and variables → Actions → New repository secret**, thêm lần lượt:

| Tên secret | Giá trị |
|---|---|
| `VITE_SUPABASE_URL` | Project URL ở bước 1.2 |
| `VITE_SUPABASE_ANON_KEY` | Publishable / anon key ở bước 1.2 |
| `SUPABASE_PROJECT_REF` | Project ref (phần `abcd1234`) |
| `SUPABASE_ACCESS_TOKEN` | Token ở bước 1.5 |

### 3. Bật GitHub Pages và chạy
1. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Tab **Actions** → chọn **Set up Supabase (database + AI function)** → **Run workflow**. Chờ dấu ✅.
3. Tab **Actions** → chọn **Deploy website (GitHub Pages)** → **Run workflow**. Chờ dấu ✅.
4. Mở **https://thtv494.github.io/qua-tang/** trên điện thoại, đăng nhập.
   - iPhone: Safari → nút Chia sẻ → **Add to Home Screen** để có biểu tượng như app.
   - Android: Chrome → ⋮ → **Add to Home screen**.

---

## (Tuỳ chọn, trả phí) AI ngay trong app
Nếu sau này muốn AI trả kết quả ngay trong app thay vì mở Claude.ai: tạo API key tại [platform.claude.com](https://platform.claude.com) (nạp tối thiểu $5, mỗi lần hỏi khoảng 3–5 cent), thêm secret `ANTHROPIC_API_KEY` (và tuỳ chọn `ALLOWED_EMAIL`) rồi chạy lại 2 workflow. Không thêm thì app giữ chế độ miễn phí.

## Sửa / thêm ý tưởng quà
Danh sách quà nằm ở `src/data/catalog.ts`. Mỗi dòng là một món: tên tiếng Anh (dùng để tìm trên cửa hàng), tên tiếng Việt, giá tham khảo, độ tuổi, sở thích phù hợp, cửa hàng. Sửa xong commit lên `main`, web tự cập nhật.

## Chạy thử trên máy
```bash
npm install
npm run dev
```
Không có file `.env.local` thì app chạy **chế độ thử**: dữ liệu lưu trong trình duyệt, chưa có AI. Muốn nối Supabase thật, tạo `.env.local`:
```
VITE_SUPABASE_URL=https://abcd1234.supabase.co
VITE_SUPABASE_ANON_KEY=...
```

## Cấu trúc
- `src/` – giao diện React (Vite + TypeScript)
- `src/lib/suggest.ts` – thuật toán chọn 5 món từ danh sách
- `src/lib/stores.ts` – link tìm kiếm các cửa hàng Mỹ
- `supabase/schema.sql` – bảng `recipients`, `gifts` + bảo mật RLS
- `supabase/functions/suggest-gifts/` – hàm gọi Claude (giữ API key bí mật trên server)
- `.github/workflows/` – tự động triển khai web và Supabase
