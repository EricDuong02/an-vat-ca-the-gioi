# Ăn Vặt Cả Thế Giới — Shopify Storefront (Demo)

Website bán bánh kẹo cho shop **Ăn Vặt Cả Thế Giới** (TikTok Shop: @anvatcathegioiahi)
— slogan *NGON KHÓ CƯỠNG*.

🌐 Web live: **https://ericduong02.github.io/an-vat-ca-the-gioi/**

## Tính năng

- Trang chủ + 15 sản phẩm thật của shop (tên, giá tham khảo, ảnh thật)
- Tìm kiếm + lọc theo danh mục (Kẹo / Kẹo dẻo / Bánh / Socola / Hạt & đậu / Healthy)
- Trang chi tiết sản phẩm, chọn số lượng
- Giỏ hàng lưu localStorage, tăng/giảm/xóa, tiến độ miễn phí vận chuyển (đơn từ 299.000đ)
- 3 combo giá tốt chỉ bán trên website (chiến lược: TikTok Shop bán lẻ giá rẻ, website bán combo giá trị cao)
- Checkout COD: validate họ tên / SĐT Việt Nam (10 số, bắt đầu bằng 0) / địa chỉ, tạo mã đơn `AVCTG-YYMMDD-XXXX`
- Test end-to-end bằng Playwright (7 test, chạy trên bản build thật qua `vite preview`)

## Chạy local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc + vite build
npm run preview    # http://localhost:4173
npm run test:e2e   # Playwright, tu dong dung preview server
```

## Dữ liệu & giá — đọc kỹ trước khi bán thật

- Sản phẩm, giá và ảnh trong `src/data/products.ts` + `src/data/productImages.ts`
  lấy từ bảng giá shop đã kiểm tra ngày **26/10/2026** (Shopee / Lazada).
  **Giá là giá tham khảo**, chủ shop cần cập nhật giá bán chính thức trước khi nhận đơn thật.
- Ảnh sản phẩm nhúng base64 (thumbnail) để deploy tĩnh không cần server ảnh.
- Đơn hàng hiện chỉ là **demo phía client** (COD, mã đơn random, không trừ kho,
  không gửi email, không thanh toán thật).

## Nối Shopify thật (khi có store)

Shop hiện chưa có store Shopify kết nối. Code đã chuẩn bị sẵn adapter
kiểu Shopify trong `src/lib/shopify.ts`:

1. Tạo store Shopify, bật Storefront API, lấy Storefront access token.
2. Copy `.env.example` thành `.env` và điền:
   - `VITE_SHOPIFY_STORE_DOMAIN=ten-shop.myshopify.com`
   - `VITE_SHOPIFY_STOREFRONT_TOKEN=shpat_...`
3. `loadCatalog()` sẽ tự lấy sản phẩm từ Storefront API thay cho catalog local.
   (Cần thêm bước đồng bộ giỏ → Shopify cart/checkout trước khi bán thật.)

## Deploy

GitHub Actions tự động:

- `ci.yml` — mỗi push lên `main`: build + chạy Playwright E2E.
- `deploy.yml` — build với `--base=/an-vat-ca-the-gioi/` và deploy lên GitHub Pages.

Bật Pages một lần trong repo Settings → Pages → Source: **GitHub Actions**.

## Công nghệ

Vite + React 19 + TypeScript, CSS thuần (không UI framework),
Playwright, GitHub Actions.
