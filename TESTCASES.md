## SauceDemo (https://www.saucedemo.com/) — Test cases

Purpose: a complete, implementable list of test cases and edge cases for the Sauce Demo web app. Each case includes preconditions, test steps, test data (when applicable), expected results, priority, and notes useful when coding tests with Playwright or similar frameworks.

Test data (official demo users)
- standard_user / secret_sauce — normal user
- locked_out_user / secret_sauce — locked out (login should fail)
- problem_user / secret_sauce — visual/functional problems intentionally
- performance_glitch_user / secret_sauce — slower responses

Global precondition for most tests
- Browser in a clean state (no cookies/localStorage) unless the test requires state.
- Start at https://www.saucedemo.com/

How to read each case
- Title — short name
- Preconditions — required starting state
- Steps — explicit, numbered actions
- Expected — what to assert/observe
- Priority — (P0 high / P1 medium / P2 low)
- Notes / Edge variants — additional checks

---

## 1. Login tests

1.1 Login — standard user (happy path)
- Preconditions: at login page
- Steps:
  1. Fill `#user-name` with `standard_user`.
  2. Fill `#password` with `secret_sauce`.
  3. Click `#login-button`.
- Expected:
  - Redirect to products/inventory page.
  - `[data-test="title"]` visible with text `Products`.
  - No error banner displayed.
- Priority: P0

1.2 Login — locked out user (error message)
- Steps:
  1. Fill `#user-name` with `locked_out_user` and `#password` with `secret_sauce`.
  2. Click login.
- Expected:
  - Error element `[data-test="error"]` visible.
  - Text contains `Sorry, this user has been locked out.`
- Priority: P0

1.3 Login — problem_user (visual/functional anomalies)
- Steps: same as standard login with `problem_user`.
- Expected:
  - Login may succeed; verify landing page loads and products list is visible.
  - If product images or layout differ, capture screenshots for later analysis.
- Priority: P1

1.4 Login — performance_glitch_user (timing)
- Steps: login with `performance_glitch_user`.
- Expected:
  - Page loads successfully but may exhibit delays; assert product title appears within a reasonable timeout (e.g., 30s).
  - Measure and log response time.
- Priority: P2

1.5 Login — empty credentials validation
- Steps:
  1. Leave username empty, fill password, click login.
  2. Fill username, leave password empty, click login.
  3. Leave both empty and click login.
- Expected:
  - Appropriate error messages shown (non-empty / required). If the app shows a specific `Epic sadface` message, assert that.
- Priority: P0

1.6 Login — invalid credentials
- Steps:
  1. Use random username / password and click login.
- Expected:
  - Error message shown (invalid credentials).
- Priority: P1

1.7 Login — remember state / session
- Steps:
  1. Login as `standard_user`.
  2. Refresh the page and verify user still sees products (session persisted).
  3. Close and re-open browser (if automation supports) and assert session behavior.
- Expected:
  - Behavior depends on app; document actual behavior and assert accordingly.
- Priority: P2

---

## 2. Inventory / Products page

2.1 Products list loads
- Preconditions: logged in (standard_user)
- Steps:
  1. On inventory page, verify list of product cards is present.
  2. Count product items and assert count > 0.
- Expected:
  - Product titles, descriptions and prices visible.
- Priority: P0

2.2 Product details navigation
- Steps:
  1. Click on a product name or image to open product details.
  2. Verify product title, description and price match the listing.
- Expected:
  - Details page visible and back navigation returns to inventory.
- Priority: P1

2.3 Sorting — name A→Z and Z→A, price low→high and high→low
- Steps:
  1. Use the sort/select control to pick each sort option.
  2. Capture the product order and verify it matches the required sort.
- Expected:
  - Items reorder correctly for each sort option.
- Priority: P1

2.4 Add multiple products from inventory
- Steps:
  1. Click `Add to cart` on several items (2–6).
  2. Verify shopping cart badge increments accordingly.
- Expected:
  - Badge displays exact number of added items.
  - Each added item shows a `Remove` button in place of `Add to cart`.
- Priority: P0

2.5 Remove product from inventory list
- Steps:
  1. Add product, then click its `Remove` button on inventory page.
  2. Verify badge decrements and button reverts to `Add to cart`.
- Expected: state updated accordingly.
- Priority: P0

---

## 3. Shopping cart page

3.1 Open cart and verify items
- Preconditions: add at least one product
- Steps:
  1. Click the cart icon.
  2. Verify cart contains the items added with correct names, prices, and quantity = 1 per item.
- Expected:
  - Cart page shows each added product and a `Checkout` button.
- Priority: P0

3.2 Remove item in cart
- Steps:
  1. On cart page click `Remove` for one item.
  2. Verify item disappears and badge updates.
- Expected: cart updates and badge decrements.
- Priority: P0

3.3 Checkout button navigation
- Steps:
  1. Click `Checkout` from cart.
  2. Verify navigation to `Checkout: Your Information` page.
- Expected: correct page loaded.
- Priority: P0

---

## 4. Checkout flow

4.1 Checkout happy path
- Preconditions: at least one item in cart
- Steps:
  1. From cart, click `Checkout`.
  2. Fill `firstName`, `lastName`, `postalCode` with valid values.
  3. Click `Continue`.
  4. On `Overview` page, click `Finish`.
- Expected:
  - Order confirmation page shows `THANK YOU FOR YOUR ORDER` and relevant messaging.
- Priority: P0

4.2 Checkout — missing required fields
- Steps:
  1. Submit checkout with empty `firstName`, `lastName` or `postalCode` (test each individually and all empty).
- Expected:
  - Error message visible telling user to fill in required fields.
- Priority: P0

4.3 Checkout — cancel/back behavior
- Steps:
  1. From `Your Information`, click `Cancel` or back to cart.
  2. From `Overview`, click `Cancel` to return to inventory or cart (observe behavior).
- Expected:
  - User returns to expected page and cart state remains unchanged.
- Priority: P1

4.4 Checkout — price and total calculations
- Steps:
  1. Add multiple items, go to Checkout Overview.
  2. Verify item subtotal sum, tax calculation, and total are correct (recompute in test).
- Expected: arithmetic matches displayed values within rounding rules.
- Priority: P1

---

## 5. Menu / Header actions

5.1 Open side menu and logout
- Steps:
  1. Click hamburger/menu button.
  2. Click `Logout`.
- Expected:
  - User returned to login page; session cleared.
- Priority: P0

5.2 Reset app state
- Steps:
  1. Add items to cart, open menu, click `Reset App State`.
  2. Verify cart badge cleared and inventory `Add to cart` buttons reset.
- Expected: app state reset to initial.
- Priority: P1

---

## 6. Error messages & UI validations

6.1 Generic error banners
- Steps:
  1. Trigger known error (locked user) and verify banner text.
  2. Dismiss banner (if dismiss control exists) and verify it disappears.
- Expected: correct messages and dismiss behavior.
- Priority: P1

6.2 Product image/resource failures (problem_user)
- Steps:
  1. Login as `problem_user` and inspect images/resources.
  2. Verify app handles broken images gracefully (alt text, layout preserved).
- Priority: P2

---

## 7. Negative and edge cases

- 7.1 Network offline during login — simulate offline and attempt login; expect failure and error messaging.
- 7.2 Slow network/timeouts — assert app recovers and shows loading indicators.
- 7.3 Large number of clicks — rapidly click `Add to cart` multiple times on same or different items; assert idempotent behavior and correct badge.
- 7.4 Multiple tabs — add items in tab A, open tab B (same session) and verify state consistency.
- 7.5 Unusual characters in checkout fields — supply unicode / long strings / SQL-like input and verify validation/sanitization.
- 7.6 Session expiry — simulate or wait for session expiry; attempt actions and assert redirect to login.
- 7.7 Currency/locale formatting — verify price formatting remains correct (if applicable).

For each edge case: capture screenshots, network logs, and any error messages.

---

## 8. Accessibility checks (basic)

- 8.1 Keyboard navigation — tab through login and inventory; ensure focus order is logical and buttons accessible via keyboard.
- 8.2 Semantic HTML — ensure important controls have accessible names (aria-labels, alt for images).
- 8.3 Contrast and readable text — sample a couple of pages to verify contrast (manual or automated).

---

## 9. Performance & smoke checks

- 9.1 Page load timings — measure time to first meaningful paint and time to interactive for inventory page.
- 9.2 Bulk add/remove — measure how app performs when adding/removing 10+ items repeatedly.

---

## 10. Cross-browser & responsive

- 10.1 Run core smoke tests (login, add-to-cart, checkout) in Chromium, Firefox, WebKit.
- 10.2 Responsive layouts — verify inventory and cart pages at mobile and tablet sizes (e.g., Pixel 5, iPhone 12, iPad dimensions).

---

## 11. Test implementation notes

- Use Playwright fixtures to centralize login flows (replayable `storageState` or direct UI login). Prefer UI login for tests that validate login behavior.
- Keep tests small and focused: one assertion purpose per test where practical.
- Capture screenshots on failures; enable trace capture for flaky tests.
- Data-driven tests: implement sorting and price calculation verifications with small helper functions that compute expected results.

---

## 12. Minimal prioritized test plan (suggested order)
1. Login happy path, locked out user, empty credentials (P0)
2. Add/remove single product, cart badge, open cart (P0)
3. Checkout happy path and missing fields (P0)
4. Reset app state, logout (P1)
5. Sorting and product details (P1)
6. Negative/networks, problem_user observations (P2)
7. Accessibility and cross-browser (P2)

---

If you want, I can also produce this same content as separate test files grouped by feature (`login.md`, `inventory.md`, `checkout.md`) or export a CSV/JSON matrix for data-driven test generation. Tell me which format you prefer and I will create it.
