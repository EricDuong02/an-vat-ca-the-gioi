# Ăn Vặt Cả Thế Giới — Shopify Theme

Theme Shopify viết riêng cho shop kẹo **Ăn Vặt Cả Thế Giới**
("NGON KHÓ CƯỠNG"). Repo này **là** theme của store
`1bv5p9-2u.myshopify.com` — sửa code ở đây rồi deploy thì store đổi theo.
Một nguồn duy nhất, không còn 2 code riêng rẽ.

## Có gì trong theme

- `layout/theme.liquid` — khung trang, header, footer, giỏ hàng trượt (drawer)
- `sections/hero.liquid` — banner đỏ/vàng, tiêu đề + slogan
- `sections/featured-collection.liquid` — lưới sản phẩm trang chủ
- `sections/main-product.liquid` — trang chi tiết sản phẩm
- `sections/main-collection.liquid` — trang bộ sưu tập (có phân trang)
- `sections/main-cart.liquid` — trang giỏ hàng
- `snippets/product-card.liquid` — thẻ sản phẩm (ảnh tỉ lệ 3:4 cố định,
  thẻ cao bằng nhau nên các hàng thẳng tắp)
- `assets/theme.css` / `assets/theme.js` — giao diện + giỏ hàng AJAX

Sản phẩm, giá, tồn kho lấy trực tiếp từ Shopify (không hard-code trong theme).
15 sản phẩm đã có sẵn trên store, ảnh thật, giá tham khảo (xem lại giá bán
chính thức trong Admin → Products trước khi mở bán).

## Deploy lên Shopify

Cách nhanh nhất (Shopify CLI):

```bash
shopify theme push --store 1bv5p9-2u.myshopify.com
```

Hoặc deploy bằng tay: nhân bản theme đang live trong Admin
(Online Store → Themes → ... → Duplicate), ghi đè các file trong repo lên
bản copy đó, rồi Publish.

## Lưu ý

- Store đang ở chế độ dev (trang mật khẩu "Opening soon" bật). Muốn public:
  chọn gói rồi bấm Private → Public → Launch store trong Online Store.
- Bản web React cũ đã dời sang `../an-vat-ca-the-gioi-react-backup`
  (chỉ giữ làm tham khảo, không dùng nữa).
