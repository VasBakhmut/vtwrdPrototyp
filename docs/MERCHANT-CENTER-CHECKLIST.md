# Google Merchant Center: what to confirm with the client

One call, one list. Everything here is needed either by Google (marked G) or by the website so that the site, the feed and the checkout say exactly the same thing.
Sources: Google Merchant Center Help (Misrepresentation, Product data specification, Checkout requirements, Missing contact information).
Checked 2026-12-16. Google changes these rules, so re-read the policy pages before submitting.

## Status after the client call (2026-12-16)

Answered and now on the site: delivery area and price, no pick-up, own vehicle, delivery 2 to 3 days after production, installation 2 to 3 days after it is ready, no returns for change of mind, cancellation until the factory has finished, refunds through Stripe in 3 to 5 days, 5-year warranty on our faults, no deposit, GST registered from 1 October 2025.
Pages: `/shipping-and-delivery` and `/returns-and-refunds`. Product data: `docs/PRODUCT-DATA-SHEET.md`.

Still open: production time in days; street address for the Merchant Center account; list of postcodes for the delivery area; real product photos; freestanding cabinet prices; the order email address.

## A. The business (G: must match the site and the Merchant Center account)

1. Legal name and trading name. (We show "VT Wardrobes", ABN 59 451 532 306.)
2. **Street address where the business operates.** Google wants a real, verifiable physical address and may ask for ID or business documents to verify it. The site currently shows only "Melbourne, Victoria". Ask whether the address may be shown in the footer and on the Contact page. A home-based service business has to decide this before applying.
3. Phone, email and opening hours. (We show 0403 491 016 and vtwardrobes@gmail.com.) Confirm they are final.
4. Is a Google Business Profile already set up, and does it use the same name, address and phone?
5. Is the business registered for GST? Prices on the site include GST.

## B. Shipping (G: shipping costs and times must be shown in full)

6. Where do you deliver? All of metropolitan Melbourne? Give the suburbs or postcodes. Outside that area: no delivery, or a different price?
7. Delivery price. The site says a flat $99 per order without installation, and delivery included when installation is chosen. Is that right for every product, including doors?
8. Any free-delivery rule (for example over an amount)?
9. **Production time** (from order or approved measure to ready), as a range in business days.
10. **Delivery time** after production, as a range in business days, and which days you deliver.
11. Installation: how soon after delivery or approval, and how is the date agreed?
12. Do you ship by courier or deliver in your own vehicle? Is pickup possible?

## C. Returns, refunds, cancellations (G: the policy must be on the site)

Items are made to measure. Tell us what you actually do:

13. Do you accept returns or exchanges? For how many days? On which items?
14. Can an order be cancelled? Until when (for example before production starts)? Is the deposit refunded?
15. Faulty or damaged goods: how long does the customer have to report them, and what do you do (repair, replace, refund)?
16. Who pays freight on a return or a replacement?
17. How long does a refund take?
18. Confirmation that you will follow the Australian Consumer Law (consumer guarantees cannot be removed by the policy).

## D. Warranty

19. Warranty period for the product and for the installation, and what is not covered.

## E. For every product we list (G: product data)

The shop has 15 layouts (12 with a price, 3 freestanding cabinets without one) and 3 sliding-door sets. For each one confirm:

20. The final price including GST, and what it covers ("supply only" or installed). The price in the feed must equal the price on the page and at checkout.
21. Brand. If VT Wardrobes makes it, the brand is "VT Wardrobes". If a supplier makes it and you resell it, Google expects the manufacturer's brand. Which is it?
22. Product code. We have SKUs already. There is no barcode (GTIN), which is normal for made-to-measure goods. We mark such items as having no identifier.
23. What is included, in exact numbers: sections, rails, shelves, drawers, door type.
24. Size (width, height, depth) and weight of each package, if you ship by courier.
25. Material and colour (we say 16 mm Classic White board). Any other finishes sold online?
26. **Photos.** Google needs clear photos of the product itself, without text, logos or watermarks, and not a placeholder. Do you have real photos of each layout and each door set? Planner pictures may not be accepted.
27. Is each item always available to order, or only at certain times?
28. Freestanding cabinets (3 items): price, size, weight, colour and material. They have no price yet, so they cannot be listed.

## F. Checkout and payments (G: checkout rules)

29. Is the Stripe account live, verified and in the business's name? What payment methods are on?
30. Do you want a deposit option? The code has it switched off. If the price at checkout is a deposit, it can clash with the price in the feed. Full payment only is safest.
31. Which email receives orders and sends confirmations? Who answers a customer after payment?
32. Are invoices or tax receipts sent with the GST amount?

## G. After the answers

The website side, done from the answers above:

- Pages `/shipping-and-delivery` and `/returns-and-refunds`, linked from the footer, product pages and checkout.
- Shipping and return details added to the product structured data.
- Updated Terms, Contact and footer with the confirmed address, hours and warranty.
- The product feed file (see `docs/BACKEND-ENDPOINTS.md`).
- Account side (client): claim the domain `vtwardrobes.com.au` (DNS record), verify the business, add the feed, set up shipping and returns in the account to match the site.

Do not publish warranty, production time or return terms anywhere before the client confirms them. Until then the site states none of them.
