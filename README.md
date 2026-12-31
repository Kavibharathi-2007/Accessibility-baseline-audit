# Accessibility Baseline & Repository Architecture Audit

A starter monorepo for an accessibility baseline and architecture review of the National Portal of India (https://www.india.gov.in/).

## Important evidence note
This repository contains an audit framework and candidate issues to validate. Lighthouse and keyboard-only testing have not been run as part of this starter package. Do not treat candidate issues as confirmed defects or invent scores. Add real test results and screenshots before submission.

## Repository structure
```text
.
├── client/       # Minimal Vite client
├── server/       # Express API skeleton
├── docs/         # Audit and architecture documentation
├── tests/        # Test notes
├── package.json
└── README.md
```

## Requirements
- Node.js 20+
- npm 10+

## Setup
```bash
npm install
```

Open two terminals from the repository root.

Terminal 1:
```bash
npm run dev:server
```

Terminal 2:
```bash
npm run dev:client
```

Client: http://localhost:5173  
API health check: http://localhost:4000/health

Run tests:
```bash
npm test
```

Build client:
```bash
npm run build
```

## Audit completion checklist
1. Open the target website in a desktop browser.
2. Run Lighthouse in Chrome DevTools and save the actual report.
3. Navigate the site using only the keyboard; record observed focus order and keyboard traps, if any.
4. Capture screenshots of each verified finding.
5. Replace candidate findings in `docs/audit-report.md` with evidence-backed findings.
6. Add screenshots under `docs/screenshots/`.
7. Commit and push the completed repository.
