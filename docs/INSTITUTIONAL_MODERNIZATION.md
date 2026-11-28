# URA 2.0 — Institutional modernization release closeout

## Implemented source
- Fourteen institutional registers, role-based review, assignments, priorities, personal assigned work, record filtering, audited transitions, printable records.
- Department registry with Commissioner-managed activation and editing.
- Independent budget subledger: fiscal funds, appropriations, expenditures, independent approval, balanced journal lines and exact reversals. No real funds or changes to the original tax Treasury.
- Structured form builder with text, number, date and checkbox fields; immutable template snapshots in submissions, retirement, printable responses.
- Institutional dashboard with capped sample totals.
- Private in-app notifications for assignment and decision changes; mark as read.
- Preliminary dark mode and responsive forms.
- Server-only new collections and explicit Firestore deny rules.

## Deferred enhancements (outside the 2.0 release scope)
Department records do not create new authorization roles. Budget subledger does not consolidate with taxpayer Treasury, support transfers or close fiscal periods. Forms support four field types, not conditional logic or attachments. Hearing requests do not schedule sessions. The existing simulation engine remains manual; scenario request register is not automatic execution. Notifications load on demand, not push. Published institutional records are visible to signed-in citizens, not anonymous visitors. Lists are capped; no full pagination. Visual review and Firebase integration testing are required release verification, not new feature scope. No further generation is required for 2.0.

## Release acceptance and verification
Run npm.cmd install --prefix functions and npm.cmd test --prefix functions. Run node.exe --check functions/modernization.js and node.exe --check functions/institutional.js. Check browser modules using node.exe --input-type=module --check with stdin. Test through emulator/staging: cross-user record isolation, staff/executive boundaries, assignment, notification ownership, duplicate reversal, insufficient appropriation, independent approvals, required form fields, escaping, mobile/dark appearance and existing tax workflows.

## Deployment after review
Merge the PR only after validation. From the repo root, git pull origin main, npm.cmd install --prefix functions, npm.cmd test --prefix functions, firebase.cmd deploy --only firestore:rules,functions --project unified-revenue-authority. GitHub Pages remains unchanged. No Firebase Storage. No deployment has been performed by this branch.
