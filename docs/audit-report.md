# Accessibility Baseline Audit Report

## Target
- Website: National Portal of India
- URL: https://www.india.gov.in/
- Review type: baseline accessibility and repository architecture audit
- Status: starter report; findings below are hypotheses to verify.

## Scope and method
Review the public-facing landing page and representative navigation/search interactions. Use:
- Chrome Lighthouse accessibility audit (record the actual score and report date).
- Keyboard-only navigation using Tab, Shift+Tab, Enter, Space, and Escape where relevant.
- Visual inspection at desktop and narrow viewport sizes.
- Browser developer tools to inspect semantics and accessible names.

## Candidate findings to validate
These are not confirmed defects. Confirm each item with reproducible evidence before assigning final severity.

| ID | Candidate area | What to verify | Initial priority |
|---|---|---|---|
| A11Y-01 | Skip navigation | Whether a visible-on-focus skip link exists and moves focus to main content | P1 |
| A11Y-02 | Navigation menus | Whether menus can be opened, traversed, and dismissed with keyboard controls | P1 |
| A11Y-03 | Search control | Whether the input has a programmatic accessible name and results/status are announced | P1 |
| A11Y-04 | Headings and links | Whether heading levels and link names communicate structure and purpose | P2 |
| ARCH-01 | Content and UI coupling | Whether navigation/content data is separated from presentation and can be tested independently | P2 |

## Evidence log
For every confirmed issue, add:
- Page URL and date/time tested.
- Exact keyboard steps or assistive-technology context.
- Expected result and observed result.
- Screenshot or Lighthouse report path.
- Browser and viewport details.
- Impacted users and a concise remediation.

No Lighthouse score is included because a real run has not yet been captured.

## Remediation approach
1. Address keyboard access and programmatic names first.
2. Use semantic HTML and predictable focus management.
3. Ensure visible focus indicators meet contrast requirements.
4. Add automated checks to the client test pipeline, while retaining manual keyboard testing.
5. Keep content and navigation data separate from UI components where practical.

## Reference material
- Government of India Guidelines for Indian Government Websites: https://guidelines.india.gov.in/guidelines/
- GIGW focus areas: https://guidelines.india.gov.in/focus-areas/
- Ministry of Home Affairs accessibility features: https://www.mha.gov.in/accessibility-features
- Target website: https://www.india.gov.in/

## Lighthouse Accessibility Results

- Website: National Portal of India
- Accessibility Score: 98/100
- Passed Audits: 24
- Additional Manual Checks: 10
- Main Landmark: Issue detected
- Keyboard Navigation: Focus indicator visible

## Manual Testing

Manual accessibility checks were reviewed using Lighthouse.
Two screenshots documenting the manual checks are available in the screenshots folder.

Some checks remain unverified and require further testing.
