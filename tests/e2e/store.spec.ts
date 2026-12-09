import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("trang chu hien thi hero va du 15 san pham", async ({ page }) => {
  await expect(
    page.getByRole("heading", { name: /NGON KHÓ CƯỠNG/ }),
  ).toBeVisible();
  await expect(page.getByTestId("product-count")).toHaveText("15 sản phẩm");
  await expect(page.getByTestId("product-card")).toHaveCount(15);
  await expect(
    page.getByText("Kẹo sữa bò viên nén").first(),
  ).toBeVisible();
});

test("tim kiem loc dung san pham", async ({ page }) => {
  await page.getByTestId("search-input").fill("sữa bò");
  await expect(page.getByTestId("product-count")).toHaveText("1 sản phẩm");
  await expect(page.getByTestId("product-card")).toHaveCount(1);
  await expect(page.getByText("Kẹo sữa bò viên nén").first()).toBeVisible();

  await page.getByTestId("search-input").fill("khong co mon nay");
  await expect(page.getByTestId("no-results")).toBeVisible();
});

test("loc theo danh muc Keo deo", async ({ page }) => {
  await page.getByTestId("filter-Kẹo dẻo").click();
  await expect(page.getByTestId("product-count")).toHaveText("3 sản phẩm");
  await expect(page.getByTestId("product-card")).toHaveCount(3);
});

test("them vao gio: dem, tam tinh va ghi chu mien phi ship dung", async ({
  page,
}) => {
  await page.getByTestId("add-to-cart-3").click();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
  await page.getByTestId("cart-button").click();
  await expect(page.getByTestId("cart-drawer")).toBeVisible();
  await expect(page.getByTestId("cart-subtotal")).toHaveText("44.500đ");
  await expect(page.getByTestId("freeship-note")).toContainText("254.500đ");
});

test("chi tiet san pham: chon so luong 2 roi them vao gio", async ({
  page,
}) => {
  await page
    .getByRole("button", { name: "Kẹo sữa bò viên nén" })
    .first()
    .click();
  await expect(page.getByTestId("product-detail")).toBeVisible();
  await page.getByTestId("detail-qty").fill("2");
  await page.getByTestId("detail-add-to-cart").click();
  await expect(page.getByTestId("cart-count")).toHaveText("2");
  await expect(page.getByTestId("cart-subtotal")).toHaveText("89.000đ");
});

test("gio hang luu lai sau khi tai lai trang", async ({ page }) => {
  await page.getByTestId("add-to-cart-34").click();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
  await page.reload();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
});

test("checkout end-to-end: SDT sai bi chan, SDT dung dat don thanh cong", async ({
  page,
}) => {
  // Combo Van Phong 149.000 + Keo sua bo 44.500 = 193.500, ship 25.000
  await page.getByTestId("add-combo-combo-van-phong").click();
  await page.getByTestId("add-to-cart-3").click();
  await expect(page.getByTestId("cart-count")).toHaveText("2");

  await page.getByTestId("cart-button").click();
  await expect(page.getByTestId("cart-subtotal")).toHaveText("193.500đ");
  await page.getByTestId("go-checkout").click();
  await expect(page.getByTestId("checkout-page")).toBeVisible();
  await expect(page.getByTestId("checkout-total")).toHaveText("218.500đ");

  await page.getByTestId("checkout-name").fill("Nguyễn Văn A");
  await page.getByTestId("checkout-phone").fill("123");
  await page.getByTestId("checkout-address").fill("36B Ngõ 1, Đại Mỗ, Hà Nội");
  await page.getByTestId("place-order").click();
  await expect(page.getByTestId("checkout-error")).toBeVisible();
  await expect(page.getByTestId("order-success")).toHaveCount(0);

  await page.getByTestId("checkout-phone").fill("0987654321");
  await page.getByTestId("place-order").click();
  await expect(page.getByTestId("order-success")).toBeVisible();
  await expect(page.getByTestId("order-code")).toHaveText(
    /^AVCTG-\d{6}-[A-Z0-9]{4}$/,
  );
  await expect(page.getByTestId("order-total")).toHaveText("218.500đ");
  // Dat xong gio hang duoc xoa sach
  await expect(page.getByTestId("cart-count")).toHaveText("0");
});
