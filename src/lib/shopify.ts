// Shopify Storefront API adapter (kieu du lieu giong Shopify that).
//
// Hien tai shop chua co store Shopify that ket noi (Shopify connector bao
// not_connected), nen storefront chay bang catalog local trong
// src/data/products.ts — dung dinh dang giong Shopify de sau nay chi can
// bat bien moi truong la dong bo that, khong phai viet lai UI.
//
// De noi store that:
//   1. Tao store Shopify, bat Storefront API, lay Storefront access token.
//   2. Tao file .env tu .env.example:
//        VITE_SHOPIFY_STORE_DOMAIN=an-vat-ca-the-gioi.myshopify.com
//        VITE_SHOPIFY_STOREFRONT_TOKEN=shpat_...
//   3. fetchShopifyProducts() se thay the catalog local.
// Xem https://shopify.dev/docs/api/storefront
import { PRODUCTS, type Product } from "../data/products";

export interface ShopifyProductVariant {
  id: string;
  price: { amount: string; currencyCode: string };
  compareAtPrice?: { amount: string; currencyCode: string } | null;
  title: string;
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  featuredImage?: { url: string; altText?: string | null } | null;
  variants: { edges: Array<{ node: ShopifyProductVariant }> };
}

const STOREFRONT_QUERY = `
  query Products($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id handle title description productType
          featuredImage { url altText }
          variants(first: 1) {
            edges { node { id title price { amount currencyCode } compareAtPrice { amount currencyCode } } }
          }
        }
      }
    }
  }
`;

export function shopifyConfigured(): boolean {
  return Boolean(
    import.meta.env.VITE_SHOPIFY_STORE_DOMAIN &&
      import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN,
  );
}

/** Map 1 san pham Shopify -> Product dung trong UI. */
export function mapShopifyProduct(node: ShopifyProduct): Product {
  const variant = node.variants.edges[0]?.node;
  const price = variant ? Math.round(Number(variant.price.amount)) : 0;
  const compareAt = variant?.compareAtPrice
    ? Math.round(Number(variant.compareAtPrice.amount))
    : undefined;
  return {
    id: Number(node.id.replace(/\D/g, "").slice(-6)) || 0,
    handle: node.handle,
    name: node.title,
    category: (node.productType as Product["category"]) || "Kẹo",
    price,
    compareAtPrice: compareAt,
    unit: variant?.title && variant.title !== "Default Title" ? variant.title : "1 gói",
    description: node.description,
    image: node.featuredImage?.url ?? "",
  };
}

/** Lay catalog tu Shopify Storefront API; tra ve null neu chua cau hinh. */
export async function fetchShopifyProducts(): Promise<Product[] | null> {
  if (!shopifyConfigured()) return null;
  const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as string;
  const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN as string;
  const res = await fetch(`https://${domain}/api/2025-10/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query: STOREFRONT_QUERY, variables: { first: 50 } }),
  });
  if (!res.ok) throw new Error(`Shopify Storefront API: HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);
  const nodes: ShopifyProduct[] = json.data.products.edges.map(
    (e: { node: ShopifyProduct }) => e.node,
  );
  return nodes.map(mapShopifyProduct);
}

/** Catalog hien tai: Shopify neu co cau hinh, khong thi local. */
export async function loadCatalog(): Promise<Product[]> {
  try {
    const remote = await fetchShopifyProducts();
    if (remote && remote.length > 0) return remote;
  } catch (err) {
    console.warn("[shopify] khong lay duoc catalog tu Shopify, dung catalog local:", err);
  }
  return PRODUCTS;
}
