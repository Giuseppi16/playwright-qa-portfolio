# SauceDemo Test Cases

Target: [Swag Labs on saucedemo.com](https://www.saucedemo.com).

**Data:** credentials, product names and messages were read from the live site on 2026-12-07 and live in `data/saucedemo.ts`. Prices are never hard-coded. Tests read them from the product list and compute expected amounts from them.

**†** marks an expected result the site does not document. The test records the current behaviour and carries the `@assumption` tag.

| ID | Type | Title | Preconditions | Steps | Expected Result | Priority |
|---|---|---|---|---|---|---|
| **Login** | | | | | | |
| SD-01 | Positive | Valid login | Login page open | Log in as `standard_user` with the shared password | Inventory opens with the title "Products" | High |
| SD-02 | Negative | Wrong password | Login page open | Valid username, wrong password | Error "Username and password do not match any user in this service"; stays on login | High |
| SD-03 | Negative | Wrong username | Login page open | Unknown username, valid password | Same error as SD-02; stays on login | High |
| SD-04 | Negative | Empty username | Login page open | Empty username, valid password | Error "Username is required" | Medium |
| SD-05 | Negative | Empty password | Login page open | Valid username, empty password | Error "Password is required" | Medium |
| SD-06 | Negative | Both fields empty | Login page open | Click Login with nothing entered | Error "Username is required" | Medium |
| SD-07 | Negative | Locked-out user | Login page open | Log in as `locked_out_user` | Error "Sorry, this user has been locked out."; stays on login | High |
| SD-08 | Edge | Username case sensitivity | Login page open | Log in as `STANDARD_USER` | Rejected with the invalid-credentials error† (OQ-1) | Low |
| **Logout and access control** | | | | | | |
| SD-09 | Positive | Log out from the side menu | Logged in | Open menu, click Logout | Login page shown with an empty username field | High |
| SD-10 | Negative | Inventory URL without login | Not logged in | Open `/inventory.html` directly | Error "You can only access '/inventory.html' when you are logged in."; no products shown | High |
| SD-11 | Negative | Back button after logout | Logged in, then logged out | Browser back | Login page; no products shown | Medium |
| SD-12 | Edge | Cart after logout and login | Logged in with 1 product in cart | Log out, log in again | Cart still holds the product† (OQ-2) | Medium |
| **Cart** | | | | | | |
| SD-13 | Positive | Add one product | Logged in, empty cart | Add Backpack | Button shows "Remove"; cart badge shows 1 | High |
| SD-14 | Positive | Add several products | Logged in, empty cart | Add 3 products, open cart | Badge shows 3; cart lists exactly those 3 | High |
| SD-15 | Positive | Remove from the product list | 2 products in cart | Click Remove on one | Its button returns to "Add to cart"; the other stays; badge shows 1 | High |
| SD-16 | Positive | Remove one from the cart page | 3 products in cart | Open cart, remove one | The other 2 remain; badge shows 2 | High |
| SD-17 | Positive | Remove all from the cart page | 2 products in cart | Open cart, remove both | Cart is empty; badge hidden | High |
| SD-18 | Boundary | Add every product | Logged in, empty cart | Add all products on the list | Badge equals the number of products listed | Medium |
| SD-19 | Positive | Prices match list and cart | Logged in, empty cart | Note prices, add 2 products, open cart | Each cart price equals its list price | High |
| **Checkout** | | | | | | |
| SD-20 | Positive | Buy one product | Logged in, empty cart | Add Backpack, checkout, fill details, Finish | Overview item total equals the list price; "Thank you for your order!"; badge cleared | High |
| SD-21 | Negative | First name missing | 1 product, on checkout form | Leave first name empty, Continue | Error "First Name is required"; stays on form | High |
| SD-22 | Negative | Last name missing | 1 product, on checkout form | Leave last name empty, Continue | Error "Last Name is required"; stays on form | High |
| SD-23 | Negative | Postal code missing | 1 product, on checkout form | Leave postal code empty, Continue | Error "Postal Code is required"; stays on form | High |
| SD-24 | Edge | Cancel from the checkout form | 1 product, on checkout form | Click Cancel | Cart page with the product still listed | Medium |
| SD-25 | Edge | Checkout with an empty cart | Logged in, empty cart | Open cart, click Checkout | Checkout form opens† (OQ-3) | Medium |
| **Order totals with several products** | | | | | | |
| SD-26 | Positive | Item total equals the sum of price tags | Backpack, Bike Light, Bolt T-Shirt in cart | Checkout to overview | Item total equals the sum of the three list prices | High |
| SD-27 | Positive | Total equals item total plus tax | Same 3 products | Checkout to overview | Total = item total + tax | High |
| SD-28 | Positive | Overview matches cart | Same 3 products | Compare cart and overview | Same products and same prices | Medium |
| SD-29 | Edge | Item total after removing a product | Same 3 products | Remove Bike Light in cart, checkout | Item total equals the sum of the remaining two prices | High |
| SD-30 | Positive | Complete a multi-product order | Same 3 products | Checkout, fill details, Finish | "Thank you for your order!"; badge cleared | High |

## Open Questions

1. **Username case:** is the username meant to be case sensitive?
2. **Cart after logout:** should a cart survive logout and login? Today it does.
3. **Empty cart:** should checkout be blocked when the cart is empty? Today it is allowed.
4. **Tax:** the tax rate and rounding rule are not documented. Tests only check that total = item total + tax, not the tax amount itself.
5. **Customer fields:** what formats and lengths are valid for names and postal code? Only "required" is checked, with neutral placeholder values.
6. **Other users:** `problem_user`, `performance_glitch_user`, `error_user` and `visual_user` exist but their expected behaviour is not specified. Not tested.
7. **Out of scope:** sorting, product detail pages, "Reset App State", footer links and session expiry.
8. **Quantity:** each product can be added once. Is multiple quantity of the same product intended?
9. **Browsers and devices:** only desktop Chromium was run.
