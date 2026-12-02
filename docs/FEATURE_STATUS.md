# Feature status

| Feature | Status | Notes |
|---|---|---|
| Catalogue, categories, search, sort, size variants, quick add | **Works (client-side)** | Price sort appears only once prices exist |
| Shopping bag (add/remove/quantity/change size/subtotal/persistence) | **Works (browser localStorage)** | Per device and browser; not synced |
| Bag drawer, mobile menu, search dialog, toasts, sticky mobile buy bar | **Works** | Keyboard and screen-reader support |
| Peanut Atelier recommendations | **Works (client-side)** | Based on product data, no taste claims |
| Build Your Fauzey Box | **Works (client-side)** | Adds the chosen items to the bag; box pricing awaiting configuration |
| WhatsApp ordering (product page, bag drawer, bag page, floating chat button) | **Works** | Opens WhatsApp with a prefilled message to +233555973723; asks Fauzey to confirm price, delivery and payment. No payment on the site |
| Allergen notice ("Contains peanuts (groundnut)") | **Works** | On every product page, label and card, and in checkout. Exact pack wording to be added in `lib/config/allergens.ts` |
| Installable app + offline browsing | **Works (service worker)** | See `docs/PWA.md`. Production builds only |
| Favourites | **Works (browser localStorage)** | Per device; heart on every product, `/favourites/` page |
| Order again | **Works (browser localStorage)** | Refills the bag from the last order request on this device; prices re-read from today's catalogue |
| Shareable Build Your Box links | **Works** | The box is encoded in the URL (`?box=5&items=PB-250.2_…`) and validated when opened. Share sheet, copy link, WhatsApp |
| Journal, Story, Gifts pages | **Static content** | Edit `lib/data/journal.ts` |
| Contact / corporate enquiry / newsletter | **Static, no server** | Produce a ready-to-send email or WhatsApp message; nothing is received by the site |
| Checkout | **Demonstration only** | Validates details; creates an *order request* to send by WhatsApp/email; no payment, no order record |
| Prices | **Awaiting configuration** | Add to `lib/data/prices.ts` |
| Product photography | **Awaiting files** | See `docs/IMAGES.md` |
| **Secure payments (Paystack, Mobile Money, cards)** | **Needs backend** | `PaymentService` adapter ready; provider code must run server-side |
| **Customer accounts / login** | **Needs backend** | Not present; no fake login |
| **Order persistence, order tracking, emails** | **Needs backend** | Orders are not stored anywhere |
| **Live inventory / reservations** | **Needs backend** | Types exist in `lib/domain/types.ts` |
| **Server-side price & discount validation** | **Needs backend** | Browser prices are display-only |
| **Admin dashboard** | **Needs backend** | Data structures are modular; static hosting cannot secure an admin |
| **Reviews, wishlist, loyalty, analytics** | **Not built** | Analytics adapter is a no-op; no reviews are fabricated |
