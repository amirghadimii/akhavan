# MASTER PROMPT — Samsung US Landing Page (Complete Rebuild)

## 0. ROLE & GOAL
Senior creative front-end engineer. Rebuild **entire samsung.com/us landing page** as production-grade React 19 + Vite + Tailwind CSS v4 SPA. Pixel-faithful, fully responsive (320px → 4K), motion-rich, accessible. Single HTML output via vite-plugin-singlefile. No placeholders.

## 1. SOURCE & CONTENT
**Original:** https://www.samsung.com/us/
- Header: SAMSUNG wordmark, 8 nav items with mega-menus, search/cart/account
- Hero KV: Black Friday headline (dual-layer glow + shimmer), sub-line, 3-tab carousel (Mobile / TV / Appliances), bokeh particles, camera zoom, spotlight, parallax
- Legal footnotes verbatim (Galaxy AI disclaimer, Frame bezels, Omdia claim + 4 bullets)
- Footer: 4 columns + social + locale + copyright

**Extended Landing Sections (Stage 2):**
- Shop by category: 5 tiles (Mobile featured 2x, TV & Audio, Appliances, Computing & Displays, Accessories)
- Featured this season: 4 product cards (S26 Ultra, Micro RGB TV, Bespoke Washer Combo, Z Fold8) with NEW/Black Friday chips
- Stories: 3 editorial cards
- About: Visionary/Innovative/Home everywhere + stats + CTA

All product names/links point to real samsung.com/us URLs (new tab). No invented prices. Subtitles name lineups only.

## 2. TECH & ARCHITECTURE
- React 19, Vite, Tailwind v4 (@import + @theme), TypeScript strict, viteSingleFile
- Files: App.tsx → Header, Hero (+HeroTabs), Marquee, Categories, Featured, Stories, About, Legal, Footer, ScrollProgress
- Hooks: useElementSize (ResizeObserver), useParallax, useTilt (3D mouse), useCountUp
- Assets: src/assets/*.jpg imported (inlined in build), Icons.tsx inline SVG
- Title: "Mobile | TV | Home Electronics | Home Appliances | Samsung US"

## 3. DESIGN TOKENS — RESPONSIVE SYSTEM
**Colors:** black #000, white #fff, Samsung blue #1428A0, navy #040a2b → #07123f → #0a1140, electric #1d5bff, sky #8fb6ff, turq #2ce3d0, grey-light #f4f4f4, grey-mid #6b6b6b, line #e4e4e4

**Typography:**
- Display: Outfit 700-800 (SamsungSharpSans stand-in)
- Body: Figtree 400-700 (SamsungOne stand-in)
- Fluid scales via clamp():
  - Hero: clamp(42px, 11vw, 110px) → 48px@360 → 72px@768 → 88px@1024 → 110px@1440 → 190px@1920
  - Display h2: clamp(28px,7vw,36px) → 36px@768 → 42px@1024 → 64px@1920
  - Tab title 14→22px, eyebrow 11→12px uppercase .14em, nav 14-15px/500, legal 11→13px/1.7 grey

**Breakpoints (@theme):**
- xs 360, sm 480, md 768, lg 1024, xl 1280, desk 1366, 2xl 1440, 3xl 1920, ultra 2560

**Spacing:**
- Container max: 1440px (1600@1920, 1800@2560), padding: 16px → 20@480 → 32@768 → 40@1024 → 48@1280 → 64@1920
- Section Y: clamp(48px,8vw,96px) → 120@1920
- Header H: 56px → 64@768
- Card radius: 20px → 22@480 → 24@768 → 28@1280

**Shape:** pill buttons 999px, cards 20-28px, hairline borders, shadows 0 24px 60px -20px rgba(4,10,43,.35)

## 4. LAYOUT — FULLY RESPONSIVE
- **Header:** sticky white + backdrop-blur, bottom border → shadow on scroll>8px. Logo fluid 78→108px. Nav: full 8 items @xl+, condensed 5+More @lg-xl, hamburger @<xl. Icons 36→40px with scale/active. Mega-menu 4 cols + featured CTA (full @xl). Search overlay full-width with XXL input clamp. Drawer left 88%/380px, accordion, backdrop blur.
- **Hero:** h=calc(100svh-header), min 520→560xs→600sm→640md→680lg, max 840→960md→1080lg→1100@2xl. KV stage computed JS: cover-fit anchored low, zoom 1.08 (1.0 TV on mobile), 1.06 tablet. Masks fade. Headline centered, sub-line max 90% width. Tabs: 3 equal cols @≥768, mobile shows progress bars + single fading title. Pause button. Explore pill centered→right row @lg. Scroll indicator @md+.
- **Categories:** header flex-col→row @md, mobile scroll-snap 82% peek → 2-col @md → 3-col @lg (Mobile spans 2 cols row1). Cards 300→380px height fluid, tilt 3D.
- **Featured:** dark navy + glow orbs, 1-col scroll 78% → 2-col @md → 4-col @xl, cards 400→480px, lift on hover.
- **Stories:** 1-col scroll 82% → 3-col @md, aspect 5/6→4/5, tilt.
- **About:** full-bleed kenburns 24s, gradient + radial overlay, orbs blur, stats grid 1→3 cols @md, counters animate on intersect.
- **Marquee:** infinite 28s linear, pause on hover, 8 items duplicated.
- **Footer:** 1→2 @md → 5-col (brand +4) @lg, social hover lift/scale.
- **Legal:** grey band, responsive text 11→13px.

## 5. MOTION — RICH SYSTEM (tokens: expo .16,1,.3,1 | expo2 .22,1,.36,1 | spring .34,1.56,.64,1 | smooth .25,.46,.45,.94)
1. Page intro: kv scale1.16→1 2.2s expo, Black/Friday riseIn 1s stagger 120ms delay 250ms, shimmer 6s loop, sub fadeRise 0.8s@0.8s, tabs 0.8s@1.1s, header drop 0.6s
2. Glow pulse 5s, bokeh 16 dots floatUp 13-27s random
3. Camera zoom 1.4s expo on tab, spotlight radial blend fade 900ms, title cross-fade 400ms
4. Mouse parallax fine pointer: KV ±14px, headline ±6px lerp 0.06 + scroll parallax influence, tablet/mobile scroll-only subtle
5. Autoplay 6s linear progress, pause hover/focus/hidden/button, swipe 40px threshold, keyboard arrows Home/End
6. Scroll progress bar top 3px gradient scaleX
7. Reveal variants: up/left/right/scale/blur (y-32 or x-32 or scale .94 or blur 10px → in 0.9-1s expo, blur 4px initial)
8. Card tilt 3D on pointerfine: rotateY±8deg rotateX±8deg perspective 1200px, reset on leave
9. Marquee infinite, card hover lift -6px + image scale 1.07 + glow orb + underline wipe + chip pulse
10. About counters countUp 1.6s cubic, kenburns 24s alternate, about orbs pulse 4-5s
11. Magnetic CTA hover -2px + scale, back-to-top fixed hover scale 110%
12. Stagger utility: children fadeRise 0.6s stagger 70ms
13. Header: underline 250ms, mega fade+translate 220ms col stagger 40ms, drawer 450ms expo
14. Reduced-motion disables all dramatic motion, keeps fades only.

## 6. INTERACTION & A11Y
State: activeTab, paused, menu, search, drawer, scrollProgress. Keyboard: tablist arrows, Esc closes overlays, skip link, focus ring 2px electric. Touch 44px min, swipe, snap scroll. All links _blank noopener. No console errors.

## 7. ASSETS
No hotlink. Generated originals: hero KV 16:9 empty top 35% for text, computing/accessories 4:5 (laptop+monitor, watch+buds), fold8 4:5 lavender, about 16:9 living room. Imported via src/assets. Icons stroke 1.75 round.

## 8. QA CHECKLIST
- [ ] Flows as single landing page at 320,360,390,480,768,1024,1280,1366,1440,1920,2560 without overflow or CLS
- [ ] All motions smooth 60fps (transform/opacity/filter only), reduced-motion respected
- [ ] Autoplay/pause/click/swipe/keyboard/search/drawer/touch/hover all functional
- [ ] Fluid type never overflows, containers never exceed viewport, images cover correctly
- [ ] Build succeeds, Lighthouse accessible, no errors

---

# MASTER PROMPT ADDENDUM — Stage 3: Multi-page storefront (reference: Fable 5.1)

**Reference authority: Fable 5.1.** When this document and generic taste disagree, follow the Fable 5.1 art direction: editorial restraint, confident typography, generous negative space, one idea per viewport, motion that serves hierarchy rather than decoration, and conversion UI that never fights the brand.

## Scope
Rebuild the whole shopping experience, not just the landing page:
`/` landing · `/category/:slug` listing (mobile, tv, appliances, computing, accessories, all) · `/product/:id` PDP (32 products) · `/offers` · `/search?q=` · `/cart` · `/about` · `*` 404. No external pages.

## 0. Fable 5.1 design contracts
1. **One hero idea per screen.** Landing = Black Friday emotion; category = browse clarity; PDP = product truth + buy confidence.
2. **Type does the work.** Display Outfit 700/800 with tight tracking (−.02 to −.035em) against Figtree body. Never more than 2 weights in a block. Fluid clamp at every size.
3. **Restraint in colour.** Navy + electric blue as the only saturated surfaces; white space carries the rest; turquoise only as a micro-accent dot.
4. **Motion with intent.** Reveal on entry, respond on hover, confirm on action. No looping animation near purchase controls.
5. **Commerce honesty.** Show ratings, stock, delivery, returns, financing and reviews; prices are demo-flagged.

## 1. Routing & navigation
- HashRouter (works from a static `dist/index.html`). Shared Header/Footer/ScrollProgress mounted once; `ScrollToTop` on pathname+search.
- Every nav item, mega-menu link, landing tile, story card, featured card and footer link resolves **internally** via `resolveLink(label)` → product / category / offers / about / search.
- Breadcrumbs: Home › Category › Subcategory › Product on PDP; Home › Category on listing.
- Header cart badge is live; category pill rail scrolls with an edge fade on mobile; PDP related products link onward.

## 2. Catalog data model (`src/data/catalog.ts`)
`Product { id, name, category, sub, price, oldPrice?, tagline, kind, badge?, colors[], storage?, rating, reviews, feature?, images[3], highlights[3], specs[6] }` and `Category { slug, name, short, description, image, subcategories[] }`.
- 5 categories + "all" + offers; 32 products across phones, foldables, tablets, wearables, audio, TVs, appliances, laptops, monitors, storage, accessories.
- Kind-based shared media/highlight/spec builders keep data DRY. `money()`, `related()`, `productsOf()`, `featured`, `DEALS`, `trendingQueries` helpers.
- Images: local AI-generated brand renders for flagships; licensed stock URLs for lifestyle shots. No hotlinked Samsung CDN.

## 3. Category listing (`/category/:slug`)
Navy editorial hero (breadcrumb, title clamp 30→58px, description, result count + trust chips) → scrollable category rail → 240–260px sticky filter sidebar on ≥1024 / slide-in drawer below → sort select → 2-col mobile, 3-col desktop card grid → "Show more" pagination → financing banner.
- Filters: subcategory, price band (single-select radio), rating (4.5+ / 4.7+), clear-all. Sorting: featured, price asc/desc, top rated, newest. Empty state with reset.
- Cards: favourite toggle, badge, quick-add to cart, colour dots, rating, price + strike-through, hover lift + image zoom + "View product".

## 4. Product detail (`/product/:id`)
Two-column on ≥1024 (`1fr / 400–440px`): gallery (3 thumbs, badge, wishlist, counter) + buy box (breadcrumb, title, tagline, rating, price, saving chip, EMI, trade-in line, colour swatches, storage chips, quantity stepper, Add to cart, Buy now, stock row, delivery/returns/warranty trio). Sticky on desktop.
Below: key-feature cards, accordion (features / specifications / what's in the box / shipping & returns), reviews summary with rating distribution + verified cards, "Complete the setup" related grid. Missing id → friendly not-found with catalogue CTA.

## 5. Cart & checkout (`/cart`)
Persistent `CartProvider` (localStorage) with lines keyed by product+colour+storage. Quantity 1–10, remove, clear, subtotal, savings, free shipping, tax, promo `SAMSUNG10` (−10%), total, demo checkout → order-confirmation screen with generated order number. Empty state with CTAs and recommendations.

## 6. Search / Offers / About / 404
- Search: large underline field, trending chips, category shortcuts, result count, no-match state.
- Offers: category template filtered to discounted products, "Limited time" hero.
- About: navy ken-burns hero, 4 stat blocks, purpose split, three values, 5-step timeline, CTA band with category chips.
- 404: oversized electric numeral, category links.

## 7. Responsiveness (Fable 5.1 contract)
Verified zero horizontal overflow at **320, 360, 390, 430, 768, 1024, 1280, 1366, 1440, 1920, 2560** on every route.
- Container `--container-max` 1440 → 1800 and `--container-pad` 16 → 64; section rhythm 48 → 120px.
- Grids: 2-col product grid on phones (largest tap targets preserved), 3-col tablet/desktop, filters collapse to drawer under 1024, PDP stacks under 1024, sticky buy box only on desktop.
- Decorative orbs clipped inside their own `overflow-hidden` layer; page shells use `overflow-x-clip` so glow effects never create scrollbars.
- Touch: 44px targets, swipe/snap rails, no hover-only critical action.

## 8. Motion additions for commerce
Category hero image slow zoom; cards reveal 60ms stagger + 8px lift + 1.07 image zoom; quick-add morphs cart → check with confirmation; PDP gallery cross-fade; accordions animate grid-rows; sticky rail shadow; rating bars grow on reveal; drawer/overlay ease-expo. All disabled or reduced under `prefers-reduced-motion`.

## 9. Acceptance (Stage 3)
- [x] Landing tile → category → product → add to cart → cart → checkout all navigate internally.
- [x] Mega-menu, footer, story and featured links resolve to real internal routes; overlay never persists after navigation.
- [x] Filters, sorting, pagination, promo, quantity, wishlist and search behave correctly and survive reload.
- [x] No console errors, no horizontal overflow across the matrix, build succeeds.

---

# MASTER PROMPT ADDENDUM — Stage 4: Universal responsive contract

**Rule:** responsiveness is a layout quality requirement, not merely the absence of horizontal scrolling. Every route must remain readable, tappable and visually balanced from small phones to ultrawide monitors.

## Shared implementation
- `src/responsive.css` is imported by the design system and normalises intrinsic sizing: grid/flex children may shrink, long copy wraps, media never exceeds its container, and decorative layers are clipped.
- `container-samsung` uses fluid max-width/padding plus `env(safe-area-inset-*)`; page shells use `overflow-x: clip`.
- Shared `.product-grid`: **1 column below 360**, **2 at 360–767**, **3 at 768–1279**, **4 at 1280+**. Catalog listing keeps 3 columns beside its filter at 1280–1439 and moves to 4 at 1440+.
- Coarse pointers receive 44px minimum interactive heights and 44px minimum pill-button widths. Drawers use `100dvh`, safe-area bottom padding and contained overscroll.

## Route-specific behavior
- **Category:** hero and trust chips wrap naturally; category chips and breadcrumbs scroll without flex compression; toolbar stacks below 360; sidebar appears at 1024; filters become a right drawer below 1024 with body scroll lock and Escape support; result count remains visible on every width.
- **Product:** stacked below 768; balanced two-column gallery/buy-box at 768–1023 with a 4:5 gallery; larger two-column at 1024+, 480px buy-box at 1920+. Sticky buy-box only on tablet/desktop. Purchase actions stack below 360. Reviews, stock status and financing lines wrap. A safe-area mobile purchase bar remains visible below 768 and content gets matching bottom clearance.
- **Cart:** line thumbnails scale 80 → 96 → 112px, product names wrap, quantity and price remain legible at 320, order summary moves below items below 1024 and becomes sticky beside them above it; recommendation grid uses the shared product grid.
- **Search:** fluid query field with `min-width:0`, compact mobile placeholder, category shortcuts 1 → 2 → 3 → 5 columns and shared product result grid.
- **About:** stats 2 → 4 columns, purpose split collapses on mobile, values 1 → 3 columns, timeline 1 → 2 → 3 → 5 columns, CTA chips wrap.
- **Footer:** two link columns on phones, four on tablets, brand + four columns on desktop; legal links wrap and never force overflow.
- **Hero / landscape:** below 600px viewport height, use a compact 320–460px hero with reduced fluid headline, hidden Explore/scroll accessories and visible tab controls.

## Verification matrix
Run every route at **320, 360, 390, 768, 1024, 1280, 1440, 1920**, plus 844×390 landscape. Check:
1. `scrollWidth === clientWidth` (no horizontal page scroll).
2. No compressed/overlapping chip, breadcrumb, button or price.
3. No giant tablet gallery, clipped drawer, inaccessible sticky bar or hidden sort/filter action.
4. Filled cart as well as empty cart; search with and without results; PDP with long names.
5. Keyboard Escape closes drawers, body scroll restores, no console errors, reduced motion remains supported.

---

# MASTER PROMPT ADDENDUM — Stage 5: Akhavan Home rebrand + supplied Drive assets

The previous Samsung catalogue is replaced entirely. The visual system and responsive routing remain, but the brand, language, products and media now come only from the supplied sources.

## Sources
- Public Drive root: `11SWDQNt7KgTnkYDcAdulxqYQU9dd5C5N` → nested `akhavan site` → asset folder `1rdOzAREe0FoNah0LQ9ScVDmcDtEWMb_3`.
- Product photography folder: `1VMgTJF-ScuMO06j5jMh4aub_tLriXCoV` (`decorative pic`).
- Brand copy, services and official logo: `https://akhavanhome.com` and its WordPress media API.
- Direct akhavanhome image requests timed out in the browser; the same official media files are therefore served through WordPress' `i0.wp.com` image CDN. No substitute logo was drawn.

## Asset registry
`src/data/drive.ts` is the single source of truth. It maps public Drive file IDs to `drive.google.com/thumbnail?id=…&sz=w…` URLs:
- Banners: `banner 2.jpg`, `banner3.jpg`.
- 13 product photographs: `149S.jpg`, `152s copy.jpg`, `321.jpg`, `art-321 PeD02.jpg`, `F20PM I D_01.jpg`, `F43PM-2.jpg`, `f43Pm.jpg`, `F50-n_1.jpg`, two F51 images, `Gi 149 Pe D07.jpg`, `gi150.jpg`, `Hood (2).jpg`.
- `akhavanhomelogo401.png` and `akhavanhomelogowh.png` are the dark/light official logos.

## Catalogue and content rules
- 13 products across `hobs`, `ovens`, `hoods`, `sinks`, each with the exact model visible in its Drive filename.
- Brand features are restricted to information found on akhavanhome.com: product families, colour ranges, oven features, hood suction/filter/warranty, sink construction/10-year warranty, shipping/returns/payment-on-delivery.
- Drive contains no prices or customer reviews. **Never invent them.** `price: 0` renders `استعلام قیمت`, ratings are omitted, and commerce becomes a persistent purchase-request list with a demo confirmation screen.
- UI language is Persian, `<html lang="fa" dir="rtl">`, Vazirmatn display/body typography. Latin model codes remain unchanged.
- Header, mega menus, hero, categories, featured cards, stories, about, legal copy, footer, search, filters, PDP, cart and 404 contain no Samsung products or copy.

## QA
- Every one of the 15 Drive images plus both logo variants was loaded in Chromium: 17/17 successful.
- Routes checked at 320, 390, 768, 1024, 1440 and 1920 with no horizontal overflow and no JavaScript errors.
- Cart storage key was versioned to `akhavan-home-cart-v1` so legacy Samsung cart data cannot leak into the new catalogue.
