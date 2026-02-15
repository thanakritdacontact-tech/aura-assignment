# aura-ecommerce - Playwright Automation

## Automation Approach (A1)
We prioritize UI/E2E automation first for the primary commerce journey because the business risk is highest at the user-facing layer: authentication and cart intent tracking must work end-to-end. API tests are valuable, but for this flow the strongest signal is verifying the real UI wiring (routing, auth/session, pricing display, cart state). This matches the "Signal > Coverage" directive and protects the highest-risk user path early.

## Critical Scenarios (A2)
1. Login (happy path) using a seeded user.
2. Register (happy path) when credentials are not seeded.
3. Invalid login shows an error state.
4. Browse/search products and open a product detail page.
5. Add to cart and verify cart contents (name, price, quantity).
6. Cart persistence within the same session and after refresh.

## Test Architecture (B1)
- **POM design:** `/pages` contains reusable page objects for Login, Register, Products, Product Details, Cart, and Header.
- **Fixtures:** `/fixtures/test-fixtures.ts` wires POMs into Playwright tests for clean specs.
- **Utilities:** `/utils/helpers` for env + auth + form helpers, `/utils/test-data` for deterministic, unique user data.
- **Resiliency:** Locators favor `data-testid`, `data-test`, and user-facing text to avoid brittle selectors.

### Folder Structure
```
/tests
/pages
/fixtures
/utils/helpers
/utils/test-data
/docker
```

## Containerized Consistency (C1)
Our CI pipeline runs the **exact same Docker container** as local development. This guarantees environment parity and avoids "works on my machine" issues. Running the command below locally **simulates the CI run exactly** — if it passes locally, it will pass on CI.

## Run Tests (Docker - Required)
```
docker compose up --abort-on-container-exit --exit-code-from playwright
```

### Optional Local Run (non-Docker)
```
npm install
npx playwright test
```

## Environment Variables
- `BASE_URL` (default: `https://practicesoftwaretesting.com`)
- `USER_EMAIL` (seeded user for login; default: `customer@practicesoftwaretesting.com`)
- `USER_PASSWORD` (seeded user password; default: `welcome01`)

## Artifacts On Failure
- HTML report: `playwright-report/`
- Screenshots, videos, traces: `test-results/`

## Example Output
```
Running 2 tests using 1 worker
✓ Login flow - happy path
✓ Browse and add to cart verifies contents
```

## Tools Chosen
- **Playwright + TypeScript:** stable cross-browser automation with strong typing and first-class fixtures.
- **Docker:** guarantees the same runtime in local and CI.
- **POM + fixtures:** maintainable, reusable automation aligned to product flows.

## System Under Test
Default base URL: `https://practicesoftwaretesting.com/` (configurable via `BASE_URL`).
