# Playwright + JavaScript Framework

Simple, AI friendly, CI ready. Page Object Model + fixtures (no BDD).

## Setup
```bash
npm install
npx playwright install chromium
cp .env.example .env
```

## Run
```bash
npm test                 # all tests
npm run test:headed      # see the browser (maximized)
npm run test:smoke       # only @smoke tests
npm run report           # open HTML report
```

## Add a new page + test
```bash
npm run gen:page -- Login login
```
Creates `pages/LoginPage.js` and `tests/login/login.spec.js`.

## Use codegen with an AI chatbot
1. `npm run codegen`, click through your flow, copy the code.
2. Paste into your AI tool (Copilot / Claude / Cursor) with: "Convert this into the framework as per AGENTS.md".
3. The AI reads `AGENTS.md` and places locators in `pages/` and steps in `tests/`.

## What runs automatically for every test (`fixtures/baseFixture.js`)
- URL opened, window maximized (local headed) or 1920x1080 (CI)
- Failed test: screenshot attached, video + trace kept, auto retry (2 on CI, 1 local)
- Browser closed by Playwright

## CI/CD
GitHub Actions: `.github/workflows/playwright.yml`. Jenkins: `Jenkinsfile`. Reports go to `playwright-report/` and `reports/junit.xml`.
