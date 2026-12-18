# Nightledger Target

This repo is the intentionally seeded target for NightLedger. It is a small legacy-style TypeScript billing API with real Vitest tests.

Seeded SonarQube-detectable issues (Scout safe-rule allowlist):
- unused imports
- unused variables
- empty catch blocks
- duplicated branches
- needless complexity
- var instead of let/const style smells

Plus 2-3 issues that must classify needs-human (auth/payment area):
- `src/auth/session.ts`
- `src/payment/invoice.ts`

The seeded code still compiles and its tests pass — the issues are smells, not breakage.
