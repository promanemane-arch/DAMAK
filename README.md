# Damak · Storefront product adaptation

Two mobile-first, standalone pages:
- `index.html` — Christmas-themed homepage hero and featured product card
- `product.html` — product page with gallery, purchase prompt, product details and FAQ

## Verified from the source listing
- Product title: “Cardio beam Interactive Projections” (normalized here to CardioBeam Interactive Projection)
- Listing description: interactive projection solution intended to make cardio workouts engaging
- Price displayed: $59.99, with $199.99 crossed out and “SAVE 70%” shown
- The same page also labels the item “Sold out”; price, availability and discount are therefore not represented as confirmed.
- Listing claims: no phone/app/computer/software needed; included cable and wall plug; hard floors and carpet; 30-day refund; “kids and beginners” suitability. FAQ text includes an editorial “[confirm]” note and the footer contains inconsistent return instructions. These claims are explicitly qualified in the product page.
- Page has no readable variant labels in the extracted content. Variant names/options need confirmation.
- Source page provides still images and one GIF demo through its Shopify CDN. The pages currently reference those remote assets; usage permission and long-term availability are unconfirmed.

## Need from the store owner / supplier before launch
1. Confirm current price, compare-at price, inventory, and any real variant options.
2. Confirm checkout URL/payment flow, shipping countries/costs/delivery estimates, and final refund/return policy.
3. Confirm package contents, power adapter plug/voltage, dimensions, projection setup/space, compatible floor conditions, age range, and safety guidance.
4. Confirm approved product images/video and provide Damak-owned assets if supplier CDN reuse is not allowed.
5. Confirm whether “CardioBeam” is the approved product/brand spelling.

The displayed purchase buttons currently point to an information section and do not add to cart or process payment. No fake reviews, urgency counters, testimonials, or stock claims were added.

## Second product: PufforaPens™ Art Pens

- Added to the homepage at `index.html` and created `product-pufforapens.html`.
- Source page presents heat-activated pens that create raised/puffy art, recommends a hair dryer, and states age 5+ with adult supervision for heating.
- Options: 6 or 12 colors per set; bundle tiers show 1 pack $19.99, 2 packs $30.99, and 3 packs $43.99.
- Pricing display is inconsistent: product price block’s labels say “Regular price $19.99 / Sale price $33.99,” while visible storefront screenshot shows $33.99 crossed out and $19.99 as sale price. We use “from $19.99” but flag it for confirmation.
- The listing claims 40% off, “only 6 left,” 372+ sold in 7 days and 279 reviews at 4.6, while a separate review widget reports 4.8. None of these urgency or social-proof claims is reproduced.
- Shipping claims include worldwide free shipping and 10–14 business days; return content mentions both a 60-day money-back guarantee and separate 60-day warranty. These need policy confirmation.
- Exact pen count/colors per pack and safe heating distance/time are unclear/inconsistent. The page recommends adult handling; verify instructions from packaging/manufacturer before launch.
- The user supplied nine JPG images. Seven product/gallery images are now included locally in `assets/pufforapens/`, resized to 1200px and JPEG-compressed for mobile use; the product page has a working thumbnail gallery and the homepage uses the pack photo. Two were excluded: one contains broad trust/shipping/guarantee claims that conflict with the listing, and one claims washability not verified in the product details. Confirm image usage rights and claims printed inside the included marketing graphics before publishing.


## PufforaPens purchase area

- Reworked to match the supplied product-page reference: selectable 1/2/3-pack cards, independent 6/12-color selectors per pack, pink Add to Cart CTA, and payment marks below.
- The two-pack option is selected initially, matching the reference image.
- The button produces a local demo-cart confirmation with chosen pack, colors and displayed price; checkout is not connected. Payment marks mirror methods shown at the supplier checkout and must be limited to methods enabled for Damak.
- Scarcity counters and review ratings are omitted because the source provides conflicting/unverified social proof.


## Brand direction

- Store name updated to **Damak** based on the domain the user found: `damak.store`.
- Domain ownership, purchase and DNS connection are not confirmed; pages use local relative links and do not claim the domain is live.

## Logo selection

- User selected concept 02, **Color Tiles**.
- Final working SVG copied to `assets/damak-logo.svg` and integrated into the home, CardioBeam, and PufforaPens page headers.
- Editable concept source remains at `brand/damak-02-motion.svg`.


## Updated brand art direction

- Removed the Christmas snow and garland decorations from the three storefront pages.
- Replaced the pine/cream palette with a bright white base, electric blue and navy structure, plus saturated red, yellow and green accents to pair with the selected Color Tiles logo.
- Product photography and the mobile purchase controls remain in place.


## Mobile header and cart

- All pages use a left hamburger menu and centered Damak logo.
- PufforaPens shows a live estimated-delivery date 2–4 calendar days from the visitor’s current date below Add to Cart and repeats it in the cart sheet.
- Add to Cart opens a responsive cart dialog: a half-height bottom sheet on mobile and a right-side drawer on larger screens.
- The storefront remains a local prototype; checkout is still not connected, and the requested 2–4 day estimate should be replaced with the real delivery promise before launch.
