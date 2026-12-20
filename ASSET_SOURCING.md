# ASSET SOURCING & RIGHTS DOCUMENTATION — NOVA BEAUTY

This document records the origin, format, transparency status, and publication-rights status of all visual assets used in the **NOVA BEAUTY** local development prototype.

> **Important:** Do not treat unverified commercial brand packshots as cleared for publication.

---

## 1. Original Editorial & Campaign Photography (Local Assets)

All editorial, hero, campaign, category, and magazine cover visuals below are **original, unbranded still-life assets** generated specifically for this prototype (no third-party logos, trademarks, watermarks, or scraped store photography).

| Asset Path | Role | Original Source | Transparency | Rights Status |
| :--- | :--- | :--- | :--- | :--- |
| `public/images/campaigns/hero-main.jpg` | Homepage Hero Visual | Generated original editorial asset (`hero_main_1797693023885.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/campaigns/seasonal-banner.jpg` | Seasonal Campaign Banner & Popup Visual | Generated original editorial asset (`seasonal_banner_1797693033397.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/categories/skincare.jpg` | Skincare Category Tile | Generated original editorial asset (`skincare_1797693027447.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/categories/makeup.jpg` | Makeup Category Tile | Generated original editorial asset (`makeup_1797693082335.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/categories/haircare.jpg` | Haircare Category Tile | Generated original editorial asset (`haircare_1797693103463.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/categories/personal-care.jpg` | Personal Care Category Tile | Generated original editorial asset (`personal_care_1797693117049.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/categories/fragrance.jpg` | Fragrance Category Tile | Generated original editorial asset (`luxury_fragrance_flacon_1797693244560.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/editorial/sunscreen-guide.jpg` | Magazine Cover (Sunscreen & Moisturizer articles) | Generated original editorial asset (`sunscreen_guide_1797693036424.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/editorial/skincare-ingredients.jpg` | Magazine Cover (Ingredients & Categories articles) | Generated original editorial asset (`skincare_ingredients_1797693080075.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/editorial/makeup-basics.jpg` | Magazine Cover (Minimal Makeup article) | Generated original editorial asset (`makeup_basics_1797693106475.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |
| `public/images/editorial/hair-routine.jpg` | Magazine Cover (Hair Routine article) | Generated original editorial asset (`hair_routine_1797693128371.jpg`) | Opaque JPG (photo) | Prototype original — no third-party trademarks |

---

## 2. Product Packshots (30 Real-World Products)

No commercial product photographs were downloaded from competing Iranian or international stores (including Khanoumi), and no AI images were fabricated to pretend to represent real commercial packaging.

Because **commercial publication rights for official brand packshots have not yet been cleared** and local background-removal tooling (`rembg`/Python) is not installed on this machine, all 30 product cards and product detail pages use **`src/components/product/ProductPackshot.jsx`** — a clean, **genuinely transparent-background SVG vector studio packshot** system tailored to each product's packaging silhouette (`pump`, `dropper`, `tube`, `jar`, `lipstick`, `mascara`, `concealer`, `foundation`, `lipgloss`, `shampoo`, `oil`, `mist`, `perfume`, `spray`, `rollon`, `lipbalm`).

### Categories Covered (6 products each = 30 total)

- **Skincare (`sk-01` – `sk-06`)**: CeraVe Hydrating Cleanser, CeraVe Moisturising Lotion, Lafarrerr SPF50 Oil-Free, Garnier Micellar Water Pink, L'Oréal Revitalift HA Serum, Prime Sebum Control Gel.
- **Makeup (`mk-01` – `mk-06`)**: Maybelline Sky High Mascara, Maybelline Instant Age Rewind Concealer, L'Oréal Infallible 24H Fresh Wear, Maybelline SuperStay Vinyl Ink, My Velvet Matte Lipstick, My Black Diamond Mascara.
- **Haircare (`hc-01` – `hc-06`)**: L'Oréal Elseve Extraordinary Oil, Cinere Keratin Repair Shampoo, Garnier Fructis Banana Hair Food Mask, Ardene Anti-Dandruff Shampoo, Cinere Crystal Hair Serum, L'Oréal Dream Long Cream.
- **Personal Care (`pc-01` – `pc-06`)**: Nivea Soft Cream, Nivea Pearl & Beauty Roll-On, Nivea Original Care Lip Balm, CeraVe SA Smoothing Lotion, Ardene Sensitive Hand Cream, My Creamy Body Wash Rose.
- **Fragrance (`fr-01` – `fr-06`)**: My Golden Rose Body Mist, My Midnight Velvet EDP, Cinere Botanical Fresh Body Mist, My Classic Amber EDT, Nivea Fresh Natural Body Spray, My White Iris Body Mist.

### Replacing With Cleared Real Packshots Before Launch

1. Obtain licensed, transparent-background packshots (PNG/WebP) from official brand distributors or authorized press kits.
2. Save them into the existing category folders under `public/images/products/{category}/`.
3. Update each product object in `src/data/products.js` with an `image` path and render `<img src={product.image} alt={product.name} />` inside `ProductCard.jsx` and `ProductPage.jsx`.
4. Update this document with verified source URLs and written license confirmations.

---

## 3. Brand Logos

No official trademarked logo graphics were copied or invented. The Brands Directory and Homepage Featured Brands sections use **typographic text wordmarks** (`Cormorant Garamond` + Persian names).
