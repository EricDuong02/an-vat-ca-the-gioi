// Danh muc san pham that cua shop "An Vat Ca The Gioi".
// Gia la GIA THAM KHAO kiem tra ngay 26/10/2026 tu Shopee / Lazada / cua hang
// (xem workspace/candy-products/products.json). Chu shop cap nhat gia ban
// chinh thuc trong file nay hoac dong bo tu Shopify khi noi Storefront API.
import { PRODUCT_IMAGES } from "./productImages";

export type Category = "Kẹo" | "Kẹo dẻo" | "Bánh" | "Socola" | "Hạt & đậu" | "Healthy";

export interface Product {
  /** id goc trong bang gia 26/10/2026 — cung la so thu tu anh thumbnail */
  id: number;
  /** handle kieu Shopify, dung lam slug: /products/keo-sua-bo-vien-nen */
  handle: string;
  name: string;
  category: Category;
  /** gia ban (VND) — lay gia thap nhat cua listing tham chieu */
  price: number;
  /** gia goc truoc giam (neu co) */
  compareAtPrice?: number;
  unit: string;
  description: string;
  image: string;
}

export const CATEGORIES: Array<"Tất cả" | Category> = [
  "Tất cả",
  "Kẹo",
  "Kẹo dẻo",
  "Bánh",
  "Socola",
  "Hạt & đậu",
  "Healthy",
];

export const PRODUCTS: Product[] = [
  {
    id: 3,
    handle: "keo-sua-bo-vien-nen",
    name: "Kẹo sữa bò viên nén",
    category: "Kẹo",
    price: 44500,
    compareAtPrice: 55000,
    unit: "túi 100 viên",
    description:
      "Kẹo sữa bò viên nén nội địa Trung, thơm béo vị sữa, ăn vặt văn phòng rất hợp. Quy cách: 18 gói x 250g.",
    image: PRODUCT_IMAGES[3],
  },
  {
    id: 4,
    handle: "keo-c-mint-vc-mix-17-vi",
    name: "Kẹo C Mint VC mix 17 vị trái cây",
    category: "Kẹo",
    price: 45000,
    unit: "300g",
    description:
      "Kẹo C Mint bổ sung vitamin C, mix 17 vị trái cây trong một gói. Thùng 15kg (6 x 2.5kg) cho khách sỉ.",
    image: PRODUCT_IMAGES[4],
  },
  {
    id: 2,
    handle: "keo-man-o-mai-man",
    name: "Kẹo mận / Kẹo ô mai mận (PLUMS)",
    category: "Kẹo",
    price: 48545,
    unit: "gói 210g",
    description:
      "Kẹo ô mai mận chua chua ngọt ngọt, không đường, vị xí muội đậm đà. Gói 210g.",
    image: PRODUCT_IMAGES[2],
  },
  {
    id: 20,
    handle: "keo-gung-mat-ong-jinguan",
    name: "Kẹo gừng mật ong đường nâu JinGuan",
    category: "Kẹo",
    price: 119000,
    unit: "túi 500g",
    description:
      "Kẹo gừng mật ong đường nâu, ấm bụng ngày lạnh. Túi 500g, gói nhỏ 100g tiện mang theo.",
    image: PRODUCT_IMAGES[20],
  },
  {
    id: 35,
    handle: "keo-sugus-tam-giac-trai-cay",
    name: "Kẹo Sugus tam giác trái cây",
    category: "Kẹo",
    price: 46500,
    unit: "gói 210g",
    description:
      "Kẹo mềm Sugus vị trái cây, gói tam giác 210g. Lưu ý: hàng tương đương Thái Lan, xem kỹ quy cách trước khi đặt.",
    image: PRODUCT_IMAGES[35],
  },
  {
    id: 26,
    handle: "keo-deo-sua-chua-trai-cay",
    name: "Kẹo dẻo sữa chua hương vị trái cây",
    category: "Kẹo dẻo",
    price: 21000,
    compareAtPrice: 32000,
    unit: "5 thanh x 17g",
    description:
      "Kẹo dẻo sữa chua vị trái cây tổng hợp, dai mềm, chua nhẹ. Gói 5–10 thanh x 17g.",
    image: PRODUCT_IMAGES[26],
  },
  {
    id: 38,
    handle: "keo-deo-xoai-xanh-boc-vo",
    name: "Kẹo dẻo xoài xanh bóc vỏ (Mã 005)",
    category: "Kẹo dẻo",
    price: 55500,
    unit: "túi 300g",
    description:
      "Kẹo dẻo xoài xanh bóc vỏ, chua ngọt đúng vị xoài xanh. Túi 300g.",
    image: PRODUCT_IMAGES[38],
  },
  {
    id: 37,
    handle: "keo-chip-4d-co-nhan",
    name: "Kẹo Chip 4D có nhân",
    category: "Kẹo dẻo",
    price: 80000,
    unit: "túi 500g",
    description: "Kẹo chip 4D có nhân, hình ngộ nghĩnh, trẻ em rất thích. Túi 500g.",
    image: PRODUCT_IMAGES[37],
  },
  {
    id: 5,
    handle: "banh-que-cuon-trung-jaolis",
    name: "Bánh quế cuộn trứng JAOLIS vị nguyên bản",
    category: "Bánh",
    price: 79000,
    compareAtPrice: 155000,
    unit: "hộp 208g",
    description:
      "Bánh quế trứng cuộn giòn rụm, chuẩn vị nguyên bản. Thùng 12 hộp x 208g.",
    image: PRODUCT_IMAGES[5],
  },
  {
    id: 27,
    handle: "banh-tao-do-oc-cho",
    name: "Bánh táo đỏ óc chó",
    category: "Bánh",
    price: 25223,
    unit: "250g",
    description:
      "Bánh táo đỏ óc chó, ngọt thanh, ăn kèm trà rất hợp. Quy cách 250g–1kg.",
    image: PRODUCT_IMAGES[27],
  },
  {
    id: 28,
    handle: "banh-quy-lss-viet-quat",
    name: "Bánh quy LSS vị việt quất (Số 2)",
    category: "Bánh",
    price: 56500,
    unit: "túi 250g",
    description:
      "Bánh quy LSS vị việt quất, giòn xốp. Cùng dòng còn vị bơ sữa hình gấu, tart dâu chảy, socola xoắn.",
    image: PRODUCT_IMAGES[28],
  },
  {
    id: 34,
    handle: "socola-nama-408g",
    name: "Socola Nama hộp 408g",
    category: "Socola",
    price: 90000,
    unit: "hộp 408g",
    description:
      "Socola Nama mềm tan, hộp 408g. Giá tham khảo tại Thúy An Mart 90.000đ.",
    image: PRODUCT_IMAGES[34],
  },
  {
    id: 1,
    handle: "dau-den-say-gion",
    name: "Đậu đen sấy giòn",
    category: "Healthy",
    price: 40333,
    unit: "gói 500g",
    description:
      "Đậu đen sấy giòn ăn vặt ít calo. Lưu ý: ảnh gốc chỉ có một ảnh, tên sản phẩm cần chủ shop xác nhận lại.",
    image: PRODUCT_IMAGES[1],
  },
  {
    id: 21,
    handle: "khoai-lang-say-gion-mat-ong",
    name: "Khoai lang sấy giòn mật ong",
    category: "Healthy",
    price: 63000,
    unit: "túi 250g",
    description:
      "Khoai lang sấy giòn tẩm mật ong, ngọt tự nhiên, giòn rụm. Túi 250–500g.",
    image: PRODUCT_IMAGES[21],
  },
  {
    id: 6,
    handle: "dau-ha-lan-ganyuan-nguyen-ban",
    name: "Đậu Hà Lan tẩm vị nguyên bản GanYuan (số 96)",
    category: "Hạt & đậu",
    price: 75000,
    unit: "32 gói x 30g",
    description:
      "Đậu Hà Lan GanYuan vị nguyên bản, giòn đậm vị. Dòng GanYuan còn nhiều vị: cay tê, tỏi, cua, thịt bò, BBQ.",
    image: PRODUCT_IMAGES[6],
  },
];

export interface Combo {
  id: string;
  name: string;
  description: string;
  productIds: number[];
  price: number;
}

/** Combo gia tri cao — kenh Shopify tap trung combo, TikTok Shop ban le gia re (chien luoc da chot 01/11/2026). */
export const COMBOS: Combo[] = [
  {
    id: "combo-van-phong",
    name: "Combo Văn Phòng Chill",
    description: "Kẹo sữa bò + Đậu Hà Lan GanYuan + Kẹo C Mint — đủ vị cho cả tuần làm việc.",
    productIds: [3, 6, 4],
    price: 149000,
  },
  {
    id: "combo-healthy",
    name: "Combo Healthy Ít Ngọt",
    description: "Đậu đen sấy giòn + Khoai lang sấy mật ong + Kẹo gừng mật ong — ăn vặt mà vẫn nhẹ bụng.",
    productIds: [1, 21, 20],
    price: 199000,
  },
  {
    id: "combo-ca-the-gioi",
    name: "Combo Ăn Vặt Cả Thế Giới",
    description: "8 món best của shop: kẹo sữa bò, C Mint, ô mai mận, kẹo dẻo sữa chua, xoài xanh, bánh quế, Socola Nama, đậu Hà Lan.",
    productIds: [3, 4, 2, 26, 38, 5, 34, 6],
    price: 399000,
  },
];

export const FREE_SHIPPING_THRESHOLD = 299000;
export const SHIPPING_FEE = 25000;

export function formatVND(value: number): string {
  return value.toLocaleString("vi-VN") + "đ";
}

export function comboOriginalPrice(combo: Combo): number {
  return combo.productIds.reduce((sum, id) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return sum + (p ? p.price : 0);
  }, 0);
}
