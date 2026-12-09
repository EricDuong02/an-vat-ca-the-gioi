import { useMemo, useState } from "react";
import {
  CATEGORIES,
  COMBOS,
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  SHIPPING_FEE,
  comboOriginalPrice,
  formatVND,
  type Category,
  type Product,
} from "./data/products";
import { isValidVNPhone, makeOrderCode, useCart } from "./lib/cart";
import "./App.css";

type View =
  | { name: "home" }
  | { name: "product"; product: Product }
  | { name: "checkout" }
  | { name: "success"; code: string; total: number };

export default function App() {
  const cart = useCart();
  const [view, setView] = useState<View>({ name: "home" });
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"Tất cả" | Category>("Tất cả");
  const [detailQty, setDetailQty] = useState(1);

  // Checkout form
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const okCat = category === "Tất cả" || p.category === category;
      const okSearch =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return okCat && okSearch;
    });
  }, [search, category]);

  const shippingFee =
    cart.subtotal >= FREE_SHIPPING_THRESHOLD || cart.subtotal === 0
      ? 0
      : SHIPPING_FEE;
  const grandTotal = cart.subtotal + shippingFee;
  const freeshipRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal);

  function openProduct(p: Product) {
    setDetailQty(1);
    setView({ name: "product", product: p });
    window.scrollTo(0, 0);
  }

  function goHome() {
    setView({ name: "home" });
    window.scrollTo(0, 0);
  }

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cart.lines.length === 0) {
      setFormError("Giỏ hàng đang trống — hãy thêm món trước khi đặt hàng.");
      return;
    }
    if (customerName.trim().length < 2) {
      setFormError("Vui lòng nhập họ tên người nhận.");
      return;
    }
    if (!isValidVNPhone(phone)) {
      setFormError("Số điện thoại chưa đúng — nhập 10 số, bắt đầu bằng 0 (ví dụ 0987654321).");
      return;
    }
    if (address.trim().length < 5) {
      setFormError("Vui lòng nhập địa chỉ giao hàng đầy đủ.");
      return;
    }
    setFormError("");
    const code = makeOrderCode();
    const total = grandTotal;
    cart.clear();
    setCartOpen(false);
    setView({ name: "success", code, total });
    window.scrollTo(0, 0);
  }

  return (
    <div className="app">
      <header className="header">
        <button className="logo" onClick={goHome} data-testid="logo-home">
          🍭 Ăn Vặt <span>Cả Thế Giới</span>
        </button>
        <nav className="nav">
          <button onClick={goHome}>Trang chủ</button>
          <a href="#san-pham" onClick={() => setView({ name: "home" })}>
            Sản phẩm
          </a>
          <a href="#combo" onClick={() => setView({ name: "home" })}>
            Combo
          </a>
          <a
            href="https://shop.tiktok.com/"
            target="_blank"
            rel="noreferrer"
          >
            TikTok Shop
          </a>
        </nav>
        <button
          className="cart-button"
          data-testid="cart-button"
          onClick={() => setCartOpen(true)}
        >
          🛒 Giỏ hàng{" "}
          <span className="cart-count" data-testid="cart-count">
            {cart.count}
          </span>
        </button>
      </header>

      <div className="demo-banner">
        Bản demo — đặt hàng COD thử nghiệm, chưa thanh toán thật và chưa kết
        nối store Shopify thật. Giá là giá tham khảo kiểm tra ngày 26/10/2026.
      </div>

      {view.name === "home" && (
        <>
          <section className="hero">
            <h1>
              Ăn vặt cả thế giới
              <br />
              <span>NGON KHÓ CƯỠNG</span>
            </h1>
            <p>
              Bánh kẹo nội địa Trung tuyển chọn — kẹo sữa bò, kẹo dẻo, bánh
              quy, socola. Đặt combo giá tốt trên website, mua lẻ giá rẻ trên
              TikTok Shop.
            </p>
            <p className="hero-note">
              🚚 Miễn phí vận chuyển cho đơn từ {formatVND(FREE_SHIPPING_THRESHOLD)}
            </p>
            <a className="hero-cta" href="#san-pham">
              Xem sản phẩm ↓
            </a>
          </section>

          <section id="san-pham" className="section">
            <h2>Sản phẩm</h2>
            <div className="toolbar">
              <input
                data-testid="search-input"
                type="search"
                placeholder="Tìm kẹo, bánh, socola… (ví dụ: sữa bò)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="filters">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    data-testid={`filter-${c}`}
                    className={category === c ? "active" : ""}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <p className="product-count" data-testid="product-count">
              {filtered.length} sản phẩm
            </p>
            {filtered.length === 0 ? (
              <p data-testid="no-results">
                Không tìm thấy sản phẩm nào khớp “{search}”. Thử từ khác nhé.
              </p>
            ) : (
              <div className="grid">
                {filtered.map((p) => (
                  <article
                    key={p.id}
                    className="card"
                    data-testid="product-card"
                    data-handle={p.handle}
                  >
                    <button
                      className="card-image-btn"
                      onClick={() => openProduct(p)}
                      aria-label={`Xem ${p.name}`}
                    >
                      <img src={p.image} alt={p.name} loading="lazy" />
                    </button>
                    <div className="card-body">
                      <span className="card-category">{p.category}</span>
                      <h3>
                        <button onClick={() => openProduct(p)}>{p.name}</button>
                      </h3>
                      <p className="card-unit">{p.unit}</p>
                      <p className="card-price">
                        {formatVND(p.price)}{" "}
                        {p.compareAtPrice && (
                          <s>{formatVND(p.compareAtPrice)}</s>
                        )}
                      </p>
                      <button
                        className="add-btn"
                        data-testid={`add-to-cart-${p.id}`}
                        onClick={() => cart.add("product", p.id, 1)}
                      >
                        + Thêm vào giỏ
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section id="combo" className="section">
            <h2>Combo giá tốt — chỉ bán trên website</h2>
            <p>
              Theo chiến lược của shop: TikTok Shop bán lẻ từng món giá rẻ,
              website bán combo giá trị cao.
            </p>
            <div className="grid combos">
              {COMBOS.map((c) => {
                const original = comboOriginalPrice(c);
                return (
                  <article
                    key={c.id}
                    className="card combo-card"
                    data-testid="combo-card"
                  >
                    <div className="card-body">
                      <h3>{c.name}</h3>
                      <p>{c.description}</p>
                      <ul>
                        {c.productIds.map((id) => {
                          const p = PRODUCTS.find((x) => x.id === id);
                          return <li key={id}>✓ {p?.name}</li>;
                        })}
                      </ul>
                      <p className="card-price">
                        {formatVND(c.price)} <s>{formatVND(original)}</s>
                      </p>
                      <button
                        className="add-btn"
                        data-testid={`add-combo-${c.id}`}
                        onClick={() => cart.add("combo", c.id, 1)}
                      >
                        + Thêm combo vào giỏ
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </>
      )}

      {view.name === "product" && (
        <section className="section detail" data-testid="product-detail">
          <button className="back" onClick={goHome}>
            ← Quay lại sản phẩm
          </button>
          <div className="detail-grid">
            <img src={view.product.image} alt={view.product.name} />
            <div>
              <span className="card-category">{view.product.category}</span>
              <h2>{view.product.name}</h2>
              <p className="card-unit">{view.product.unit}</p>
              <p className="card-price big">
                {formatVND(view.product.price)}{" "}
                {view.product.compareAtPrice && (
                  <s>{formatVND(view.product.compareAtPrice)}</s>
                )}
              </p>
              <p>{view.product.description}</p>
              <div className="qty-row">
                <label htmlFor="detail-qty">Số lượng</label>
                <button
                  onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                >
                  −
                </button>
                <input
                  id="detail-qty"
                  data-testid="detail-qty"
                  type="number"
                  min={1}
                  value={detailQty}
                  onChange={(e) =>
                    setDetailQty(Math.max(1, Number(e.target.value) || 1))
                  }
                />
                <button
                  onClick={() => setDetailQty((q) => q + 1)}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>
              <button
                className="add-btn big"
                data-testid="detail-add-to-cart"
                onClick={() => {
                  cart.add("product", view.product.id, detailQty);
                  setCartOpen(true);
                }}
              >
                Thêm {detailQty} vào giỏ —{" "}
                {formatVND(view.product.price * detailQty)}
              </button>
            </div>
          </div>
        </section>
      )}

      {view.name === "checkout" && (
        <section className="section" data-testid="checkout-page">
          <button className="back" onClick={goHome}>
            ← Quay lại mua sắm
          </button>
          <h2>Đặt hàng — Thanh toán khi nhận hàng (COD)</h2>
          <form
            data-testid="checkout-form"
            onSubmit={placeOrder}
            className="checkout-form"
          >
            <label>
              Họ tên người nhận *
              <input
                data-testid="checkout-name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ví dụ: Nguyễn Văn A"
                autoComplete="name"
              />
            </label>
            <label>
              Số điện thoại *
              <input
                data-testid="checkout-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0987654321"
                inputMode="tel"
                autoComplete="tel"
              />
            </label>
            <label>
              Địa chỉ giao hàng *
              <input
                data-testid="checkout-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Số nhà, đường, quận/huyện, tỉnh/thành"
                autoComplete="street-address"
              />
            </label>
            <label>
              Ghi chú (không bắt buộc)
              <input
                data-testid="checkout-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ví dụ: giao giờ hành chính"
              />
            </label>
            {formError && (
              <p className="form-error" data-testid="checkout-error">
                {formError}
              </p>
            )}
            <div className="summary">
              <p>
                Tạm tính: <strong data-testid="checkout-subtotal">{formatVND(cart.subtotal)}</strong>
              </p>
              <p>
                Phí vận chuyển:{" "}
                <strong>
                  {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                </strong>
              </p>
              <p>
                Tổng cộng: <strong data-testid="checkout-total">{formatVND(grandTotal)}</strong>
              </p>
            </div>
            <button
              className="add-btn big"
              type="submit"
              data-testid="place-order"
            >
              Đặt hàng — {formatVND(grandTotal)}
            </button>
          </form>
        </section>
      )}

      {view.name === "success" && (
        <section className="section success" data-testid="order-success">
          <h2>🎉 Đặt hàng thành công!</h2>
          <p>
            Mã đơn hàng của bạn:{" "}
            <strong data-testid="order-code">{view.code}</strong>
          </p>
          <p>
            Tổng tiền thanh toán khi nhận hàng:{" "}
            <strong data-testid="order-total">{formatVND(view.total)}</strong>
          </p>
          <p>
            Shop sẽ gọi điện xác nhận đơn trong giờ làm việc. Cảm ơn bạn đã
            ủng hộ Ăn Vặt Cả Thế Giới!
          </p>
          <button className="add-btn" onClick={goHome}>
            Tiếp tục mua sắm
          </button>
        </section>
      )}

      <footer className="footer">
        <p>
          <strong>Ăn Vặt Cả Thế Giới</strong> — Ngon khó cưỡng 🍭
        </p>
        <p>
          TikTok Shop: @anvatcathegioiahi · Kho Lạng Sơn · Giao hàng toàn quốc
        </p>
        <p className="fine">
          Demo storefront — dữ liệu sản phẩm local, sẵn sàng nối Shopify
          Storefront API (xem README + src/lib/shopify.ts).
        </p>
      </footer>

      {cartOpen && (
        <div className="drawer-overlay" onClick={() => setCartOpen(false)}>
          <aside
            className="drawer"
            data-testid="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-head">
              <h2>Giỏ hàng ({cart.count})</h2>
              <button onClick={() => setCartOpen(false)} aria-label="Đóng giỏ hàng">
                ✕
              </button>
            </div>
            <p className="freeship" data-testid="freeship-note">
              {freeshipRemaining > 0
                ? `Thêm ${formatVND(freeshipRemaining)} nữa để được miễn phí vận chuyển.`
                : "🎉 Đơn của bạn được miễn phí vận chuyển!"}
            </p>
            {cart.lines.length === 0 ? (
              <p data-testid="cart-empty">
                Giỏ hàng đang trống. Chọn món ngon rồi quay lại nhé!
              </p>
            ) : (
              <>
                <ul className="cart-lines">
                  {cart.lines.map((l) => (
                    <li key={l.key} data-testid="cart-line">
                      <img src={l.image} alt={l.name} />
                      <div>
                        <p className="line-name">{l.name}</p>
                        <p className="line-unit">
                          {formatVND(l.price)} · {l.unit}
                        </p>
                        <div className="qty-row small">
                          <button
                            data-testid={`qty-dec-${l.key}`}
                            onClick={() => cart.setQty(l.type, l.id, l.qty - 1)}
                            aria-label="Giảm số lượng"
                          >
                            −
                          </button>
                          <span data-testid={`qty-${l.key}`}>{l.qty}</span>
                          <button
                            data-testid={`qty-inc-${l.key}`}
                            onClick={() => cart.setQty(l.type, l.id, l.qty + 1)}
                            aria-label="Tăng số lượng"
                          >
                            +
                          </button>
                          <button
                            className="remove"
                            data-testid={`remove-${l.key}`}
                            onClick={() => cart.remove(l.type, l.id)}
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                      <strong>{formatVND(l.price * l.qty)}</strong>
                    </li>
                  ))}
                </ul>
                <div className="summary">
                  <p>
                    Tạm tính:{" "}
                    <strong data-testid="cart-subtotal">
                      {formatVND(cart.subtotal)}
                    </strong>
                  </p>
                  <p>
                    Phí vận chuyển:{" "}
                    <strong>
                      {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                    </strong>
                  </p>
                  <p>
                    Tổng cộng: <strong>{formatVND(grandTotal)}</strong>
                  </p>
                </div>
                <button
                  className="add-btn big"
                  data-testid="go-checkout"
                  onClick={() => {
                    setCartOpen(false);
                    setView({ name: "checkout" });
                    window.scrollTo(0, 0);
                  }}
                >
                  Đặt hàng — {formatVND(grandTotal)}
                </button>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
