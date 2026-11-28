# Institutional modernization — initial increment

Adds fourteen role-aware institutional record registers, callable create/list/decision workflows, audit events, printed fictional records and a preliminary dark theme. Budget and expenditure requests are proposals only; they do not affect the existing ledger. Personnel actions do not grant permissions; form templates are text specifications, not executable form builders. Simulation requests do not execute scenarios. Existing Firebase rules deny access to the new collection by default. Citizen records are ownership filtered; approved published directives, regulations and memoranda are visible to signed-in citizens. Lists are capped at 200, with a sample notice when more exist.

## Verification before merging
Run `npm.cmd install --prefix functions`, `npm.cmd test --prefix functions`, `node --check functions/institutional.js`, and `node --input-type=module --check` with the contents of assets/institutional.js and assets/app.js on stdin. Test via Firebase emulator or a staging project: citizen ownership, staff and executive access, publication, rejected transitions, independent financial approval, escaped print text, logout and route changes. Dark theme needs visual review across existing modules.

## Remaining roadmap
Actual fund accounting, appropriations and disbursement ledger integration; structured dynamic forms; assignment ownership and unified existing-case queue; hearing scheduling; notifications; role/department configuration; public unauthenticated reporting; automatic simulation extensions; end-to-end verification. No deployment is performed by this branch.
