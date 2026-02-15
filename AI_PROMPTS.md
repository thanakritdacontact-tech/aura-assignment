# AI_PROMPTS

## Prompts Used
1. "Generate a Playwright + TypeScript POM structure for an e-commerce login and cart flow. Keep selectors resilient and use BASE_URL from env."
2. "Draft a Dockerfile + docker-compose.yml for Playwright tests that ensures local/CI parity."
3. "List critical E2E scenarios for login, browse, add-to-cart with signal > coverage."
4. "Propose a README outline that includes strategy, CI parity statement, env vars, and artifact locations."
5. "Find demo credentials and confirm routes/selectors for practicesoftwaretesting.com."
6. "Diagnose Playwright Docker image mismatch and recommend the correct base image version."
7. "Generate a short A1 automation strategy response (Clinic POS) suitable for DOCX export."

## How AI Accelerated Test Writing
- Produced a maintainable folder structure and POM outline quickly.
- Suggested resilient locator patterns (data-testid + role/text).
- Helped scaffold README and Docker execution strategy.
- Mapped routes and selectors by inspecting the upstream UI source.
- Identified seeded demo credentials to stabilize login flows.
- Flagged Docker image version mismatch and the required upgrade.

## AI Suggestions Rejected
- Pure CSS selectors for product cards without fallback to user-facing text.
- Skipping Docker or relying only on local node execution.
- Over-automating non-critical flows outside the primary business journey.
- Using `/products` and `/cart` routes without verifying the actual app routing.
- Treating the register flow as the primary login path instead of seeded creds.

## Validation Approach
- Cross-checked selectors and flows against the SUT routes and UI conventions.
- Ensured all commands run with `BASE_URL` and the required docker compose command.
- Verified that tests rely on stable UI signals and generate unique user data to avoid collisions.
- Confirmed seeded credentials from the upstream project documentation.
- Executed tests locally and in Docker (compose) and verified 2/2 passing.
