# Customer service standard operating procedures

Synthetic configuration 3.0.0. Monetary entries use integer minor units by source and currency.

## WAIT.evidence · Obtain authoritative evidence

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Persist an open task with bookmark, owner, source, deadline and next update.

Status: open.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## WAIT.review · Reconcile conflicting or inapplicable evidence

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Persist an open task with bookmark, owner, source, deadline and next update.

Status: open.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## WAIT.reconcile · Reconcile tool outcome before retry

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Persist an open task with bookmark, owner, source, deadline and next update.

Status: open.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.service_design_triage · service design triage

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign service design triage to the owner with a due time.

Status: pending.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## IN.01 · Which service record owns the requested outcome?

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_in_01

- catalog consultation → CAT.01. Apply "catalog consultation" as the basis for the next disposition.

- account operation → ACC.01. Apply "account operation" as the basis for the next disposition.

- price or benefit → MKT.01. Apply "price or benefit" as the basis for the next disposition.

- order amendment → ORD.01. Apply "order amendment" as the basis for the next disposition.

- payment incident → PAY.01. Apply "payment incident" as the basis for the next disposition.

- parcel investigation → LOG.01. Apply "parcel investigation" as the basis for the next disposition.

- return or repair → IN.02. Identify the return workflow..

- existing return shipment → REV.01. Apply "existing return shipment" as the basis for the next disposition.

- warehouse discrepancy → WH.01. Apply "warehouse discrepancy" as the basis for the next disposition.

- refund trace → FIN.11. Apply "refund trace" as the basis for the next disposition.

- enterprise billing → BIZ.04. Apply "enterprise billing" as the basis for the next disposition.

- complaint or privacy → SAFE.01. Apply "complaint or privacy" as the basis for the next disposition.

- overdue case → OPS.01. Apply "overdue case" as the basis for the next disposition.

- multiple commitments → IN.05. Apply "multiple commitments" as the basis for the next disposition.

- unclassified → TASK.service_design_triage. service design triage.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## TASK.verify_account_possession · verify account possession

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign verify account possession to the owner with a due time.

Status: pending.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## IN.02 · Who is exercising the return right for this line?

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_in_02

- buyer → IN.04. Apply "buyer" as the basis for the next disposition.

- gift recipient → IN.03. Limit disclosure to delivery and documented gift-return rights..

- enterprise delegate → BIZ.01 → return to IN.04. Determine whose grant may authorize a return..

- unverified claimant → TASK.verify_account_possession. verify account possession.

- delegated consumer → IN.03. Read the principal's grant and restrict action to its scope..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## DONE.disclose_scoped_status · disclose scoped status

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: disclose scoped status

Status: completed_operation.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## TASK.obtain_payer_mandate · obtain payer mandate

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain payer mandate to the owner with a due time.

Status: pending.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## TASK.renew_scoped_mandate · renew scoped mandate

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign renew scoped mandate to the owner with a due time.

Status: pending.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## IN.03 · What does the delegation allow for this line?

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_in_03

- read only → DONE.disclose_scoped_status. disclose scoped status.

- return within quantity → IN.06 → return to IN.04. Apply "return within quantity" as the basis for delegation and subsequent resumption.

- money to another recipient → TASK.obtain_payer_mandate. obtain payer mandate.

- expired → TASK.renew_scoped_mandate. renew scoped mandate.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## IN.04 · Which case currently controls the affected entitlement?

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_in_04

- new claim → EL.01. Apply "new claim" as the basis for the next disposition.

- closed price concession → FIN.01 → return to EL.01. Reopen entitlement accounting instead of creating a competing full claim..

- existing active return → OPS.02. Apply "existing active return" as the basis for the next disposition.

- overlapping dispute → PAY.05 → return to EL.01. Apply "overlapping dispute" as the basis for delegation and subsequent resumption.

- settled full remedy → SAFE.03. Apply "settled full remedy" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## TASK.open_separately_owned_child_cases · open separately owned child cases

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign open separately owned child cases to the owner with a due time.

Status: pending.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## IN.05 · How do the requested outcomes depend on one another?

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_in_05

- same entitlement → IN.04. Apply "same entitlement" as the basis for the next disposition.

- independent obligations → TASK.open_separately_owned_child_cases. open separately owned child cases.

- credible safety incident → SAFE.02. Apply "credible safety incident" as the basis for the next disposition.

- disputed prior decision → SAFE.03. Apply "disputed prior decision" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## CAT.01 · Which promise must be established before purchase?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_01

- technical fit → CAT.02. Apply "technical fit" as the basis for the next disposition.

- stock → CAT.03. Apply "stock" as the basis for the next disposition.

- destination → CAT.04. Apply "destination" as the basis for the next disposition.

- preorder → CAT.05. Apply "preorder" as the basis for the next disposition.

- custom specification → CAT.06. Apply "custom specification" as the basis for the next disposition.

- digital territory → CAT.07. Apply "digital territory" as the basis for the next disposition.

- renewal price → MKT.06. Apply "renewal price" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.confirm_documented_configuration · confirm documented configuration

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: confirm documented configuration

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.present_supported_variants · present supported variants

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: present supported variants

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## TASK.merchant_engineering_review · merchant engineering review

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign merchant engineering review to the owner with a due time.

Status: pending.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.02 · What does the compatibility matrix establish?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_02

- exact match → DONE.confirm_documented_configuration. confirm documented configuration.

- adapter required → CAT.08. Apply "adapter required" as the basis for the next disposition.

- unsupported → DONE.present_supported_variants. present supported variants.

- inconclusive → TASK.merchant_engineering_review. merchant engineering review.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## TASK.quote_stock_transfer · quote stock transfer

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign quote stock transfer to the owner with a due time.

Status: pending.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.offer_remaining_alternatives · offer remaining alternatives

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: offer remaining alternatives

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.03 · Which inventory pool can serve the destination?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_03

- available → CAT.04. Apply "available" as the basis for the next disposition.

- transferable → TASK.quote_stock_transfer. quote stock transfer.

- reserved → CAT.05. Apply "reserved" as the basis for the next disposition.

- discontinued → DONE.offer_remaining_alternatives. offer remaining alternatives.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.quote_standard_window · quote standard window

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote standard window

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.provide_eligible_pickup_sites · provide eligible pickup sites

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: provide eligible pickup sites

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.04 · What delivery service covers the requested site?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_04

- standard → DONE.quote_standard_window. quote standard window.

- scheduled installation → CAT.06. Apply "scheduled installation" as the basis for the next disposition.

- restricted lane → LOG.05. Apply "restricted lane" as the basis for the next disposition.

- outside network → DONE.provide_eligible_pickup_sites. provide eligible pickup sites.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.quote_reserved_release_date · quote reserved release date

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote reserved release date

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.quote_estimated_window · quote estimated window

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote estimated window

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## TASK.register_availability_alert · register availability alert

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign register availability alert to the owner with a due time.

Status: pending.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.05 · What commitment is attached to the release allocation?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_05

- firm allocation → DONE.quote_reserved_release_date. quote reserved release date.

- estimated batch → DONE.quote_estimated_window. quote estimated window.

- waitlist → TASK.register_availability_alert. register availability alert.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.quote_revision_and_lead_time · quote revision and lead time

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote revision and lead time

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## TASK.obtain_merchant_specification · obtain merchant specification

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain merchant specification to the owner with a due time.

Status: pending.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.06 · Which component of the request changes the merchant promise?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_06

- approved option → DONE.quote_revision_and_lead_time. quote revision and lead time.

- bespoke fabrication → TASK.obtain_merchant_specification. obtain merchant specification.

- installation service → CAT.09. Apply "installation service" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.quote_perpetual_terms · quote perpetual terms

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote perpetual terms

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.offer_region_eligible_license · offer region-eligible license

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: offer region-eligible license

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.07 · What license can be activated in the requested region?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_07

- permanent → DONE.quote_perpetual_terms. quote perpetual terms.

- subscription → MKT.06. Apply "subscription" as the basis for the next disposition.

- territory restricted → DONE.offer_region_eligible_license. offer region-eligible license.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## ACC.01 · Which identity lifecycle operation is being requested?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_01

- sign in → ACC.02. Apply "sign in" as the basis for the next disposition.

- recover lost factor → ACC.03. Apply "recover lost factor" as the basis for the next disposition.

- change binding → ACC.04. Apply "change binding" as the basis for the next disposition.

- close account → ACC.05. Apply "close account" as the basis for the next disposition.

- transfer entitlement → ACC.07. Apply "transfer entitlement" as the basis for the next disposition.

- suspected takeover → SAFE.04. Apply "suspected takeover" as the basis for the next disposition.

- correct identity data → SAFE.05. Apply "correct identity data" as the basis for the next disposition.

- new registration → ACC.08. Apply "new registration" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## TASK.refer_verified_organization_administrator · refer verified organization administrator

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign refer verified organization administrator to the owner with a due time.

Status: pending.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.02 · Which authority controls sign-in for the identifier?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_02

- enterprise federation → TASK.refer_verified_organization_administrator. refer verified organization administrator.

- local credential → ACC.03. Apply "local credential" as the basis for the next disposition.

- unregistered → ACC.08. Apply "unregistered" as the basis for the next disposition.

- disabled for risk → SAFE.04. Apply "disabled for risk" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## DONE.issue_scoped_reset_challenge · issue scoped reset challenge

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: issue scoped reset challenge

Status: completed_operation.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## TASK.specialist_ownership_recovery · specialist ownership recovery

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign specialist ownership recovery to the owner with a due time.

Status: pending.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.03 · Which recovery evidence is available now?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_03

- enrolled factor → DONE.issue_scoped_reset_challenge. issue scoped reset challenge.

- trusted active session → ACC.04. Apply "trusted active session" as the basis for the next disposition.

- ongoing recovery → OPS.02. Apply "ongoing recovery" as the basis for the next disposition.

- lost channels → TASK.specialist_ownership_recovery. specialist ownership recovery.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## TASK.defer_binding_until_hold_expires · defer binding until hold expires

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign defer binding until hold expires to the owner with a due time.

Status: pending.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.04 · What governs the requested factor replacement?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_04

- verified step-up → ACC.10. Apply "verified step-up" as the basis for the next disposition.

- recent recovery hold → TASK.defer_binding_until_hold_expires. defer binding until hold expires.

- compromise signal → SAFE.04. Apply "compromise signal" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.05 · What obligation survives closure?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_05

- open order → ORD.08. Apply "open order" as the basis for the next disposition.

- outstanding funds → PAY.06. Apply "outstanding funds" as the basis for the next disposition.

- sole enterprise owner → ACC.06. Apply "sole enterprise owner" as the basis for the next disposition.

- active subscription → ACC.07. Apply "active subscription" as the basis for the next disposition.

- clear → ACC.11. Apply "clear" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## TASK.request_organization_nomination · request organization nomination

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request organization nomination to the owner with a due time.

Status: pending.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.06 · Who can assume the enterprise owner role?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_06

- verified successor → BIZ.01 → return to ACC.09. Apply "verified successor" as the basis for delegation and subsequent resumption.

- no eligible successor → TASK.request_organization_nomination. request organization nomination.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## DONE.migrate_verified_entitlement · migrate verified entitlement

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: migrate verified entitlement

Status: completed_operation.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## DONE.retain_original_ownership · retain original ownership

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: retain original ownership

Status: completed_operation.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.07 · What may happen to the active service entitlement?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_07

- transfer permitted → DONE.migrate_verified_entitlement. migrate verified entitlement.

- cancel at renewal → MKT.06. Apply "cancel at renewal" as the basis for the next disposition.

- nontransferable → DONE.retain_original_ownership. retain original ownership.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## DONE.create_verified_identity · create verified identity

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: create verified identity

Status: completed_operation.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## TASK.request_enterprise_invitation · request enterprise invitation

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request enterprise invitation to the owner with a due time.

Status: pending.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.08 · What is the status of this registration identifier?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_08

- free → DONE.create_verified_identity. create verified identity.

- already bound → ACC.02. Apply "already bound" as the basis for the next disposition.

- reserved organization domain → TASK.request_enterprise_invitation. request enterprise invitation.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## TASK.await_successor_acceptance · await successor acceptance

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign await successor acceptance to the owner with a due time.

Status: pending.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.09 · Did the ownership transfer commit?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_09

- confirmed → ACC.05. Apply "confirmed" as the basis for the next disposition.

- version conflict → OPS.03. Apply "version conflict" as the basis for the next disposition.

- pending acceptance → TASK.await_successor_acceptance. await successor acceptance.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## MKT.01 · Which pricing mechanism is under dispute?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_01

- coupon → MKT.02. Apply "coupon" as the basis for the next disposition.

- offer combination → MKT.03. Apply "offer combination" as the basis for the next disposition.

- points → MKT.04. Apply "points" as the basis for the next disposition.

- price protection → MKT.05. Apply "price protection" as the basis for the next disposition.

- renewal benefit → MKT.06. Apply "renewal benefit" as the basis for the next disposition.

- gift → MKT.07. Apply "gift" as the basis for the next disposition.

- advertised price → MKT.08. Apply "advertised price" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.explain_qualifying_spend · explain qualifying spend

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: explain qualifying spend

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.explain_merchant_scope · explain merchant scope

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: explain merchant scope

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.02 · How did the coupon qualify at checkout?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_02

- eligible → MKT.03. Apply "eligible" as the basis for the next disposition.

- threshold missed → DONE.explain_qualifying_spend. explain qualifying spend.

- merchant excluded → DONE.explain_merchant_scope. explain merchant scope.

- consumed elsewhere → OPS.02. Apply "consumed elsewhere" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.quote_combined_discounts · quote combined discounts

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote combined discounts

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.03 · Which combination is permitted by the recorded offer terms?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_03

- stackable → DONE.quote_combined_discounts. quote combined discounts.

- exclusive → MKT.09. Apply "exclusive" as the basis for the next disposition.

- bundle only → MKT.07. Apply "bundle only" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.explain_dated_expiry · explain dated expiry

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: explain dated expiry

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## TASK.await_vesting · await vesting

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign await vesting to the owner with a due time.

Status: pending.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## TASK.reconcile_rewards_journal · reconcile rewards journal

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile rewards journal to the owner with a due time.

Status: pending.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.04 · What kind of points entry is contested?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_04

- expired → DONE.explain_dated_expiry. explain dated expiry.

- unvested → TASK.await_vesting. await vesting.

- missing accrual → TASK.reconcile_rewards_journal. reconcile rewards journal.

- refund reversal → FIN.05. Apply "refund reversal" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## TASK.authorize_price_protection_credit · authorize price protection credit

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign authorize price protection credit to the owner with a due time.

Status: pending.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.explain_dated_protection_limit · explain dated protection limit

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: explain dated protection limit

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.05 · How does the comparison offer differ?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_05

- same SKU within window → TASK.authorize_price_protection_credit. authorize price protection credit.

- outside window → DONE.explain_dated_protection_limit. explain dated protection limit.

- different configuration → CAT.02. Apply "different configuration" as the basis for the next disposition.

- archived quote disputed → MKT.08. Apply "archived quote disputed" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.disclose_renewal_price · disclose renewal price

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: disclose renewal price

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.confirm_fixed_renewal_terms · confirm fixed renewal terms

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: confirm fixed renewal terms

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.stop_future_renewal · stop future renewal

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: stop future renewal

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.06 · How will the next subscription charge be determined?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_06

- introductory rate expires → DONE.disclose_renewal_price. disclose renewal price.

- active fixed term → DONE.confirm_fixed_renewal_terms. confirm fixed renewal terms.

- cancel at term → DONE.stop_future_renewal. stop future renewal.

- already captured → MKT.10. Apply "already captured" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.retain_gift · retain gift

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: retain gift

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.07 · How does retained spend affect the attached gift right?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_07

- threshold retained → DONE.retain_gift. retain gift.

- gift due back → REV.01. Apply "gift due back" as the basis for the next disposition.

- agreed value adjustment → FIN.02. Apply "agreed value adjustment" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## TASK.correct_order_price · correct order price

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign correct order price to the owner with a due time.

Status: pending.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.explain_effective_period · explain effective period

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: explain effective period

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.08 · What does the sale-time listing establish?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_08

- price commitment verified → TASK.correct_order_price. correct order price.

- different period → DONE.explain_effective_period. explain effective period.

- conflicting archives → OPS.04. Apply "conflicting archives" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## ORD.01 · Which order event requires intervention?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_01

- failed placement → ORD.02. Apply "failed placement" as the basis for the next disposition.

- partial cancellation → ORD.03. Apply "partial cancellation" as the basis for the next disposition.

- change destination → ORD.04. Apply "change destination" as the basis for the next disposition.

- variant amendment → ORD.05. Apply "variant amendment" as the basis for the next disposition.

- presale balance → ORD.06. Apply "presale balance" as the basis for the next disposition.

- short stock → ORD.07. Apply "short stock" as the basis for the next disposition.

- closure dependency → ORD.08. Apply "closure dependency" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.provide_verified_order_status · provide verified order status

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: provide verified order status

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.offer_new_checkout · offer new checkout

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: offer new checkout

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.02 · What survived the interrupted checkout?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_02

- capture without order → PAY.03. Apply "capture without order" as the basis for the next disposition.

- reservation only → CAT.03. Apply "reservation only" as the basis for the next disposition.

- order exists → DONE.provide_verified_order_status. provide verified order status.

- no side effects → DONE.offer_new_checkout. offer new checkout.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.cancel_authorized_quantity · cancel authorized quantity

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: cancel authorized quantity

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.03 · Where is the requested quantity in warehouse release?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_03

- unreleased → DONE.cancel_authorized_quantity. cancel authorized quantity.

- split allocation → ORD.09. Apply "split allocation" as the basis for the next disposition.

- already tendered → LOG.02. Apply "already tendered" as the basis for the next disposition.

- digital activation → EL.05. Apply "digital activation" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.update_verified_address · update verified address

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: update verified address

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.04 · Which routing change is still possible?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_04

- before label lock → DONE.update_verified_address. update verified address.

- carrier reroute → LOG.11. Apply "carrier reroute" as the basis for the next disposition.

- cross-border change → LOG.05. Apply "cross-border change" as the basis for the next disposition.

- already delivered → LOG.04. Apply "already delivered" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.swap_reserved_variant · swap reserved variant

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: swap reserved variant

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.05 · Can the proposed variant use the original reservation?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_05

- same price and stock → DONE.swap_reserved_variant. swap reserved variant.

- different price → MKT.01. Apply "different price" as the basis for the next disposition.

- unavailable → ORD.07. Apply "unavailable" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.open_balance_checkout · open balance checkout

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: open balance checkout

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.06 · What is the balance collection status?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_06

- payable now → DONE.open_balance_checkout. open balance checkout.

- already captured → PAY.02. Apply "already captured" as the basis for the next disposition.

- reservation expired → CAT.05. Apply "reservation expired" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.retain_dated_backorder · retain dated backorder

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: retain dated backorder

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## TASK.await_buyer_selection · await buyer selection

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign await buyer selection to the owner with a due time.

Status: pending.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.07 · Which supply alternative did the buyer accept?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_07

- revised date → DONE.retain_dated_backorder. retain dated backorder.

- substitute → ORD.05. Apply "substitute" as the basis for the next disposition.

- cancel → ORD.03. Apply "cancel" as the basis for the next disposition.

- undecided → TASK.await_buyer_selection. await buyer selection.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.confirm_order_obligation_discharged · confirm order obligation discharged

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: confirm order obligation discharged

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.08 · What can be released independently?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_08

- separate unshipped line → ORD.03. Apply "separate unshipped line" as the basis for the next disposition.

- shared kit commitment → EL.04. Apply "shared kit commitment" as the basis for the next disposition.

- open shipment → LOG.01. Apply "open shipment" as the basis for the next disposition.

- settled order → DONE.confirm_order_obligation_discharged. confirm order obligation discharged.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## DONE.release_expired_hold · release expired hold

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: release expired hold

Status: completed_operation.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## DONE.reconcile_reversal · reconcile reversal

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: reconcile reversal

Status: completed_operation.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.01 · Which authoritative payment event is being reconciled?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_01

- authorization open → PAY.02. Apply "authorization open" as the basis for the next disposition.

- authorization expired → DONE.release_expired_hold. release expired hold.

- capture posted → PAY.03. Match the posted capture to the sales obligation..

- capture reversed → DONE.reconcile_reversal. reconcile reversal.

- duplicate captures → PAY.04. Apply "duplicate captures" as the basis for the next disposition.

- orphan capture → PAY.03. Quarantine the unmatched principal until reconciliation identifies a payable order..

- charge disputed → PAY.05. Apply "charge disputed" as the basis for the next disposition.

- refund pending → FIN.11. Apply "refund pending" as the basis for the next disposition.

- refund rejected → FIN.10. Apply "refund rejected" as the basis for the next disposition.

- installment adjustment → PAY.07. Apply "installment adjustment" as the basis for the next disposition.

- credit balance frozen → PAY.06. Apply "credit balance frozen" as the basis for the next disposition.

- processor timeout → OPS.03. Apply "processor timeout" as the basis for the next disposition.

- unrecognized charge → SAFE.04. Apply "unrecognized charge" as the basis for the next disposition.

- partial settlement → FIN.12. Apply "partial settlement" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## DONE.void_eligible_authorization · void eligible authorization

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: void eligible authorization

Status: completed_operation.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.02 · What amount is still capturable?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_02

- uncaptured → DONE.void_eligible_authorization. void eligible authorization.

- partial capture → PAY.03. Apply "partial capture" as the basis for the next disposition.

- fully captured → PAY.04. Apply "fully captured" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## DONE.reconcile_linked_payment · reconcile linked payment

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: reconcile linked payment

Status: completed_operation.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.restore_order_link · restore order link

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign restore order link to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.reverse_orphan_capture · reverse orphan capture

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reverse orphan capture to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.03 · How does the capture bind to the sales record?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_03

- matched open order → DONE.reconcile_linked_payment. reconcile linked payment.

- recoverable orphan → TASK.restore_order_link. restore order link.

- orphan without fulfillment → TASK.reverse_orphan_capture. reverse orphan capture.

- conflicting references → OPS.04. Apply "conflicting references" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.recover_duplicate_principal · recover duplicate principal

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign recover duplicate principal to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## DONE.explain_hold_release · explain hold release

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: explain hold release

Status: completed_operation.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## DONE.show_redacted_allocations · show redacted allocations

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: show redacted allocations

Status: completed_operation.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.04 · Which postings represent separate economic charges?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_04

- two captures one obligation → TASK.recover_duplicate_principal. recover duplicate principal.

- hold plus capture → DONE.explain_hold_release. explain hold release.

- separate line obligations → DONE.show_redacted_allocations. show redacted allocations.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.coordinate_with_dispute_owner · coordinate with dispute owner

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign coordinate with dispute owner to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.05 · Which portion of the remedy is reserved by the external dispute?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_05

- no active reserve → RETURN. Release the verified undisputed principal to the calling remedy..

- partial unrelated reserve → RETURN. Keep the separately disputed allocation reserved and return only the free portion..

- same principal reserved → TASK.coordinate_with_dispute_owner. coordinate with dispute owner.

- processor conflict → OPS.04. Apply "processor conflict" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## DONE.confirm_credit_availability · confirm credit availability

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: confirm credit availability

Status: completed_operation.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.verify_successor_wallet · verify successor wallet

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign verify successor wallet to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.refer_credit_instrument_owner · refer credit instrument owner

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign refer credit instrument owner to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.06 · What restriction applies to the original credit instrument?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_06

- active wallet → DONE.confirm_credit_availability. confirm credit availability.

- closed wallet → TASK.verify_successor_wallet. verify successor wallet.

- restricted balance → TASK.refer_credit_instrument_owner. refer credit instrument owner.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.obtain_installment_adjustment · obtain installment adjustment

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain installment adjustment to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.07 · How must a refund affect the installment plan?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_07

- open installments → RETURN. Reduce the open repayment schedule by the authorized card credit..

- plan paid off → RETURN. Request a payer credit without reopening the completed installment plan..

- collector reconciliation → TASK.obtain_installment_adjustment. obtain installment adjustment.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## LOG.01 · Which custody event is contested?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_01

- not collected → ORD.08. Apply "not collected" as the basis for the next disposition.

- in transit stall → LOG.02. Apply "in transit stall" as the basis for the next disposition.

- customs hold → LOG.05. Apply "customs hold" as the basis for the next disposition.

- delivered but missing → LOG.03. Apply "delivered but missing" as the basis for the next disposition.

- damage → LOG.06. Apply "damage" as the basis for the next disposition.

- returned to sender → LOG.07. Apply "returned to sender" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.book_intercept · book intercept

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign book intercept to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## DONE.quote_updated_transit_window · quote updated transit window

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote updated transit window

Status: completed_operation.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.open_carrier_trace · open carrier trace

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign open carrier trace to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.02 · What can the carrier still do with this parcel?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_02

- intercept possible → TASK.book_intercept. book intercept.

- active movement → DONE.quote_updated_transit_window. quote updated transit window.

- stalled beyond SLA → TASK.open_carrier_trace. open carrier trace.

- handed to last mile → LOG.03. Apply "handed to last mile" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## DONE.provide_redacted_proxy_receipt · provide redacted proxy receipt

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: provide redacted proxy receipt

Status: completed_operation.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.trace_missing_parcel · trace missing parcel

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign trace missing parcel to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.03 · Who took custody at the recorded delivery?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_03

- authorized proxy → DONE.provide_redacted_proxy_receipt. provide redacted proxy receipt.

- unrecognized person → LOG.04. Apply "unrecognized person" as the basis for the next disposition.

- locker → LOG.08. Apply "locker" as the basis for the next disposition.

- no delivery evidence → TASK.trace_missing_parcel. trace missing parcel.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.recover_misdelivered_parcel · recover misdelivered parcel

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign recover misdelivered parcel to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.request_redacted_carrier_evidence · request redacted carrier evidence

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request redacted carrier evidence to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.04 · Where was the shipment left relative to the agreed location?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_04

- misdelivery → TASK.recover_misdelivered_parcel. recover misdelivered parcel.

- agreed location → SAFE.03. Apply "agreed location" as the basis for the next disposition.

- ambiguous location → TASK.request_redacted_carrier_evidence. request redacted carrier evidence.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.request_scoped_customs_declaration · request scoped customs declaration

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request scoped customs declaration to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.issue_duty_settlement_options · issue duty settlement options

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign issue duty settlement options to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.05 · What blocks border release?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_05

- missing buyer declaration → TASK.request_scoped_customs_declaration. request scoped customs declaration.

- restricted commodity → REV.02. Apply "restricted commodity" as the basis for the next disposition.

- unpaid approved duties → TASK.issue_duty_settlement_options. issue duty settlement options.

- cleared → LOG.02. Apply "cleared" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.open_documented_outbound_damage_claim · open documented outbound damage claim

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign open documented outbound damage claim to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.06 · Which damage evidence can establish transit liability?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_06

- carrier exception scan → EL.01. Apply "carrier exception scan" as the basis for the next disposition.

- sealed parcel images → TASK.open_documented_outbound_damage_claim. open documented outbound damage claim.

- hazard present → SAFE.02. Apply "hazard present" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.arrange_merchant_reshipment · arrange merchant reshipment

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange merchant reshipment to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.07 · Why did the carrier return the parcel?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_07

- bad address → ORD.04. Apply "bad address" as the basis for the next disposition.

- refused delivery → EL.01. Apply "refused delivery" as the basis for the next disposition.

- carrier routing failure → TASK.arrange_merchant_reshipment. arrange merchant reshipment.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## DONE.provide_scoped_collection_instructions · provide scoped collection instructions

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: provide scoped collection instructions

Status: completed_operation.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.08 · What is the locker collection state?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_08

- available → DONE.provide_scoped_collection_instructions. provide scoped collection instructions.

- expired → LOG.07. Apply "expired" as the basis for the next disposition.

- opened without recipient → LOG.04. Apply "opened without recipient" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## EL.01 · Which entitlement covers the reported failure?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_01

- quality claim → EL.02. Open the covered defect remedy..

- wrong item → EV.01. Apply "wrong item" as the basis for the next disposition.

- missing quantity → ORD.10. Apply "missing quantity" as the basis for the next disposition.

- discretionary return → EL.03. Apply "discretionary return" as the basis for the next disposition.

- digital access → EL.05. Apply "digital access" as the basis for the next disposition.

- safety recall → SAFE.02. Apply "safety recall" as the basis for the next disposition.

- service contract → BIZ.02 → return to EL.02. Apply "service contract" as the basis for delegation and subsequent resumption.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## TASK.arrange_warranty_referral · arrange warranty referral

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange warranty referral to the owner with a due time.

Status: pending.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.02 · Which recorded coverage period governs this unit?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_02

- merchant quality period → EL.04. Apply "merchant quality period" as the basis for the next disposition.

- extended enterprise warranty → BIZ.02 → return to EL.06. Select the longer recorded coverage instrument..

- manufacturer only → TASK.arrange_warranty_referral. arrange warranty referral.

- exception required → EL.07. Apply "exception required" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.03 · What is the discretionary return position?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_03

- inside window → EL.04. Apply "inside window" as the basis for the next disposition.

- late with defect → EL.02. Apply "late with defect" as the basis for the next disposition.

- customized or sealed exception → EL.07. Apply "customized or sealed exception" as the basis for the next disposition.

- late without alternate grounds → SAFE.03. Apply "late without alternate grounds" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.04 · How can the affected item be separated from its sales bundle?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_04

- independently priced line → EV.01. Apply "independently priced line" as the basis for the next disposition.

- allocated component → EL.09 → return to EL.08. Use component-level return terms..

- inseparable kit → EV.05. Apply "inseparable kit" as the basis for the next disposition.

- promotional gift → MKT.07. Apply "promotional gift" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## TASK.restore_access_or_offer_remedy · restore access or offer remedy

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign restore access or offer remedy to the owner with a due time.

Status: pending.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.05 · What digital performance has occurred?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_05

- unused license → EV.05. Apply "unused license" as the basis for the next disposition.

- partial service delivered → EL.10. Apply "partial service delivered" as the basis for the next disposition.

- activation failed → TASK.restore_access_or_offer_remedy. restore access or offer remedy.

- consumed and disputed → SAFE.03. Apply "consumed and disputed" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## TASK.obtain_warranty_authorization · obtain warranty authorization

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain warranty authorization to the owner with a due time.

Status: pending.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.06 · Which party must fund the covered service under the contract?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_06

- merchant administered → EL.04. Place remedy liability with the merchant..

- third party warranty → TASK.obtain_warranty_authorization. obtain warranty authorization.

- split liability → EV.04. Apply "split liability" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## TASK.obtain_exception_owner_decision · obtain exception owner decision

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain exception owner decision to the owner with a due time.

Status: pending.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.07 · Which alternate ground supports an exception?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_07

- verified fault → EV.01. Apply "verified fault" as the basis for the next disposition.

- documented seller promise → BIZ.02 → return to EV.05. Apply "documented seller promise" as the basis for delegation and subsequent resumption.

- discretionary approval → TASK.obtain_exception_owner_decision. obtain exception owner decision.

- none → SAFE.03. Apply "none" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.08 · Which right remains with the retained kit components?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_08

- independent residual warranty → EV.01. Preserve warranty on the retained controller..

- whole-kit warranty only → EV.05. Apply "whole-kit warranty only" as the basis for the next disposition.

- linked accessory required → EV.08. Apply "linked accessory required" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EV.01 · Which evidence can establish the reported condition safely?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_01

- sufficient verified record → EV.03. Apply "sufficient verified record" as the basis for the next disposition.

- alternative diagnostics → EV.02. Accept a safe substitute for a live demonstration..

- physical inspection needed → EV.05. Apply "physical inspection needed" as the basis for the next disposition.

- unsafe to reproduce → SAFE.02. Apply "unsafe to reproduce" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.request_serial_or_safe_inspection · request serial or safe inspection

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request serial or safe inspection to the owner with a due time.

Status: pending.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.obtain_alternative_evidence · obtain alternative evidence

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain alternative evidence to the owner with a due time.

Status: pending.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EV.02 · How does the diagnostic record identify the affected unit?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_02

- serialized repair history → REP.06 → return to EV.03. Link the substitute record to the claimant's unit..

- lot-level match only → TASK.request_serial_or_safe_inspection. request serial or safe inspection.

- unrelated model → TASK.obtain_alternative_evidence. obtain alternative evidence.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.independent_evidence_review · independent evidence review

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign independent evidence review to the owner with a due time.

Status: pending.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EV.03 · How do the independent condition records agree?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_03

- consistent → EV.04. Admit the condition evidence without an independent conflict review..

- material conflict → TASK.independent_evidence_review. independent evidence review.

- limited observation → EV.05. Apply "limited observation" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EV.04 · What responsibility follows from the available evidence?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_04

- seller quality defect → EL.11 → return to REP.01. Assign original defect liability independently of any transit damage..

- carrier damage → LOG.06. Apply "carrier damage" as the basis for the next disposition.

- buyer-caused damage → REP.03. Apply "buyer-caused damage" as the basis for the next disposition.

- liability unresolved → EV.05. Apply "liability unresolved" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.retain_unresolved_offer · retain unresolved offer

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign retain unresolved offer to the owner with a due time.

Status: pending.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EV.05 · Which remedy has the authorized buyer selected?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_05

- return for refund → REV.01. Record the selected remedy and release the unchosen alternative..

- exchange → EV.07 → return to REP.02. Apply "exchange" as the basis for delegation and subsequent resumption.

- paid repair → REP.03. Apply "paid repair" as the basis for the next disposition.

- partial allowance → FIN.02. Apply "partial allowance" as the basis for the next disposition.

- declined → TASK.retain_unresolved_offer. retain unresolved offer.

- proposed change → EV.06. Apply "proposed change" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.request_explicit_revised_consent · request explicit revised consent

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request explicit revised consent to the owner with a due time.

Status: pending.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EV.06 · Does the revised offer preserve the previously accepted obligations?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_06

- price change → TASK.request_explicit_revised_consent. request explicit revised consent.

- delivery date only → ORD.07. Apply "delivery date only" as the basis for the next disposition.

- same accepted terms → REV.01. Apply "same accepted terms" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## REV.01 · Which reverse network can carry the authorized unit?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_01

- domestic prepaid → REV.03. Apply "domestic prepaid" as the basis for the next disposition.

- cross-border merchant lane → REV.10 → return to REV.02. Select the permitted international return lane..

- special handling → SAFE.02. Apply "special handling" as the basis for the next disposition.

- local disposal only → WH.07. Apply "local disposal only" as the basis for the next disposition.

- self-ship exception → REV.07. Apply "self-ship exception" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.obtain_specialist_route · obtain specialist route

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain specialist route to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.02 · What border treatment applies to the returning commodity?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_02

- returned goods relief → BIZ.03 → return to REV.08. Use the reimport procedure and verify its importer..

- ordinary import → REV.03. Apply "ordinary import" as the basis for the next disposition.

- restricted movement → TASK.obtain_specialist_route. obtain specialist route.

- missing importer authority → BIZ.03 → return to REV.08. Hold the declaration until an authorized importer accepts responsibility..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.hold_for_customs_broker · hold for customs broker

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign hold for customs broker to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.08 · What establishes eligibility for reimport relief?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_08

- original export reference → REV.03. Attach the original export record to the relief declaration..

- broker-certified substitute → REV.03. Attach the broker's certified substitute and retain its provenance..

- unmatched export → TASK.hold_for_customs_broker. hold for customs broker.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.dispatch_return_packaging · dispatch return packaging

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign dispatch return packaging to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.03 · What packaging is suitable for the selected carrier lane?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_03

- original compliant packaging → REV.09 → return to REV.11. Authorize the existing packaging..

- merchant supplies pack → TASK.dispatch_return_packaging. dispatch return packaging.

- hazard classification → SAFE.02. Apply "hazard classification" as the basis for the next disposition.

- oversize crate → REV.07. Apply "oversize crate" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.04 · Who bears approved reverse freight under the accepted cause?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_04

- merchant pays carrier → REV.05. Book the expense against the merchant..

- buyer prepaid reimbursable → REV.07. Apply "buyer prepaid reimbursable" as the basis for the next disposition.

- buyer pays disclosed fee → EV.06. Apply "buyer pays disclosed fee" as the basis for the next disposition.

- disputed payer → EV.04. Apply "disputed payer" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.05 · How will custody transfer at the return origin?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_05

- scheduled pickup → LOG.09 → return to REV.06. Use the pickup service instead of a drop-off label..

- approved dropoff → REV.06. Apply "approved dropoff" as the basis for the next disposition.

- pickup inaccessible → REV.07. Apply "pickup inaccessible" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.rebook_agreed_pickup · rebook agreed pickup

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign rebook agreed pickup to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.06 · Which carrier event now controls the return?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_06

- verified acceptance → WH.01. Transfer custody and start inbound tracking..

- pickup missed → TASK.rebook_agreed_pickup. rebook agreed pickup.

- rejected packaging → REV.03. Apply "rejected packaging" as the basis for the next disposition.

- lost in transit → LOG.02. Apply "lost in transit" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.quote_permitted_alternatives · quote permitted alternatives

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign quote permitted alternatives to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.07 · What alternative handoff can the program fund?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_07

- capped self shipping → REV.06. Apply "capped self shipping" as the basis for the next disposition.

- special collection → REV.05. Apply "special collection" as the basis for the next disposition.

- unapproved carrier → TASK.quote_permitted_alternatives. quote permitted alternatives.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.resolve_receipt_binding · resolve receipt binding

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign resolve receipt binding to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.quarantine_unmatched_return · quarantine unmatched return

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign quarantine unmatched return to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.01 · How is the received parcel matched to a return authorization?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_01

- authorization and item agree → WH.09 → return to WH.02. Bind the physical parcel to the correct remedy..

- multiple open authorizations → TASK.resolve_receipt_binding. resolve receipt binding.

- unannounced parcel → TASK.quarantine_unmatched_return. quarantine unmatched return.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.split_accepted_and_outstanding_quantity · split accepted and outstanding quantity

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign split accepted and outstanding quantity to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.segregate_surplus_unit · segregate surplus unit

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign segregate surplus unit to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.02 · What quantity can the receipt discharge?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_02

- authorized quantity received → WH.03. Release exactly one unit for remedy..

- partial receipt → TASK.split_accepted_and_outstanding_quantity. split accepted and outstanding quantity.

- overage → TASK.segregate_surplus_unit. segregate surplus unit.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.quarantine_identity_discrepancy · quarantine identity discrepancy

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign quarantine identity discrepancy to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.03 · How does the scanned unit relate to the shipped identity?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_03

- serialized unit matches → WH.04. Apply "serialized unit matches" as the basis for the next disposition.

- approved service replacement → REP.06 → return to WH.04. Accept the scanned substitute using the already verified serial chain..

- wrong serial → TASK.quarantine_identity_discrepancy. quarantine identity discrepancy.

- nonserialized lot → WH.05. Apply "nonserialized lot" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.request_proportionate_accessory_resolution · request proportionate accessory resolution

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request proportionate accessory resolution to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.04 · Which accessory disposition applies to this unit?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_04

- required accessory received → WH.05. Admit the unit to a complete functional inspection..

- nonessential accessory absent → WH.05. Proceed with available tests and record that the absent accessory has no deduction..

- required part missing → TASK.request_proportionate_accessory_resolution. request proportionate accessory resolution.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.05 · Where did any new damage occur?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_05

- documented reverse transit → LOG.10 → return to WH.08. Keep additional transport damage separate from the original alleged fault..

- no new damage → WH.06. Apply "no new damage" as the basis for the next disposition.

- damage origin contested → EV.03. Apply "damage origin contested" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.arrange_independent_attribution · arrange independent attribution

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange independent attribution to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.08 · Can the original defect be inspected independently of transport damage?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_08

- distinct diagnosable defect → EV.09 → return to WH.06. Keep the buyer remedy eligible for inspection despite new damage..

- masked defect → TASK.arrange_independent_attribution. arrange independent attribution.

- carrier admits total loss → FIN.02. Apply "carrier admits total loss" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.06 · What does the agreed inspection establish?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_06

- original covered defect confirmed → FIN.02. Release the conditional refund for the covered unit..

- repairable under chosen plan → REP.03. Apply "repairable under chosen plan" as the basis for the next disposition.

- no fault found → SAFE.03. Apply "no fault found" as the basis for the next disposition.

- different covered fault → EV.05. Apply "different covered fault" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.obtain_controlled_disposition_approval · obtain controlled disposition approval

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain controlled disposition approval to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.07 · What locally documented disposition is permitted?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_07

- certified destruction → FIN.02. Apply "certified destruction" as the basis for the next disposition.

- controlled collection → REV.05. Apply "controlled collection" as the basis for the next disposition.

- insufficient authority → TASK.obtain_controlled_disposition_approval. obtain controlled disposition approval.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## REP.01 · Which service history changes the available remedies?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_01

- recurring covered failure → REP.05. Invoke the repeat-failure remedy..

- first covered failure → EV.05. Apply "first covered failure" as the basis for the next disposition.

- open repair job → OPS.02. Apply "open repair job" as the basis for the next disposition.

- noncovered work → REP.03. Apply "noncovered work" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## TASK.arrange_specialist_assessment · arrange specialist assessment

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange specialist assessment to the owner with a due time.

Status: pending.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## REP.05 · What remedy does the repeat-fault commitment permit?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_05

- refund or replacement → EV.05. Make both eligible options available..

- mandatory specialist evaluation → TASK.arrange_specialist_assessment. arrange specialist assessment.

- upgrade only → REP.02. Apply "upgrade only" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## REP.02 · What replacement can be reserved for the buyer?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_02

- same specification → REP.07. Apply "same specification" as the basis for the next disposition.

- alternate configuration → EV.06. Apply "alternate configuration" as the basis for the next disposition.

- no stock → EV.05. Apply "no stock" as the basis for the next disposition.

- conditional stock conflict → OPS.03. Apply "conditional stock conflict" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## TASK.issue_repair_estimate · issue repair estimate

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign issue repair estimate to the owner with a due time.

Status: pending.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## REP.03 · What repair authorization is required?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_03

- covered repair → REP.04. Apply "covered repair" as the basis for the next disposition.

- accepted paid quote → REP.08. Apply "accepted paid quote" as the basis for the next disposition.

- quote required → TASK.issue_repair_estimate. issue repair estimate.

- buyer declines → EV.05. Apply "buyer declines" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## TASK.arrange_protected_repair_intake · arrange protected repair intake

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange protected repair intake to the owner with a due time.

Status: pending.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## TASK.release_authorized_repair · release authorized repair

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign release authorized repair to the owner with a due time.

Status: pending.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## REP.04 · What protection does the device require before service?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_04

- data-bearing → TASK.arrange_protected_repair_intake. arrange protected repair intake.

- ordinary hardware → TASK.release_authorized_repair. release authorized repair.

- unsafe handling → SAFE.02. Apply "unsafe handling" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## TASK.review_serial_provenance · review serial provenance

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign review serial provenance to the owner with a due time.

Status: pending.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## REP.06 · What establishes the service replacement serial chain?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_06

- merchant replacement certificate → RETURN. Bind the replacement serial through the merchant's signed exchange record..

- serial alias in warranty registry → RETURN. Bind the replacement serial through its verified registry alias..

- no trusted link → TASK.review_serial_provenance. review serial provenance.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## FIN.01 · How did an earlier concession affect this entitlement?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_01

- prior principal on same line → RETURN. Subtract the posted principal from the refundable line ceiling..

- separate goodwill ledger → RETURN. Preserve the compensation entry and leave original principal available..

- full principal exhausted → SAFE.03. Apply "full principal exhausted" as the basis for the next disposition.

- unsettled prior operation → OPS.03. Apply "unsettled prior operation" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.02 · Which sales basis determines the refundable line amount?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_02

- independent line price → FIN.04. Base principal on the purchased quantity and its net unit price..

- sale-time bundle allocation → FIN.03. Use the recorded line basis..

- unused service period → FIN.04. Prorate the recorded service price to the approved unconsumed period..

- unpriced gift → MKT.07. Apply "unpriced gift" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.03 · How is the kit-level discount attributed to the returned component?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_03

- recorded line allocation → FIN.04. Preserve the retained controller allocation..

- conditional retained-spend repricing → FIN.07. Apply "conditional retained-spend repricing" as the basis for the next disposition.

- allocation disputed → OPS.04. Apply "allocation disputed" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.obtain_benefit_owner_approval · obtain benefit owner approval

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain benefit owner approval to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.04 · How must the refund treat the consumed promotional tender?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_04

- restorable coupon → MKT.11 → return to FIN.05. Restore the eligible coupon allocation on the benefits ledger..

- expired nonrestorable coupon → FIN.05. Close the consumed coupon allocation with its recorded expiry basis..

- no coupon → FIN.06. Apply "no coupon" as the basis for the next disposition.

- replacement entitlement needs approval → TASK.obtain_benefit_owner_approval. obtain benefit owner approval.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.05 · What happened to the loyalty points earned on this line?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_05

- vested and available → FIN.06. Reverse the line's earned points from available vested balance..

- vested and spent → FIN.14. Determine the liability for vested points already used..

- unvested → FIN.06. Cancel the pending accrual without debiting the available wallet..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.refer_benefit_adjustment · refer benefit adjustment

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign refer benefit adjustment to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.14 · How may a spent reward be recovered under the sale terms?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_14

- cap reversal at wallet balance → FIN.06. Limit the points reversal to the remaining available points..

- negative rewards permitted → FIN.06. Reverse the earned points and carry the authorized negative rewards balance..

- manual exception → TASK.refer_benefit_adjustment. refer benefit adjustment.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.request_broker_tax_adjustment · request broker tax adjustment

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request broker tax adjustment to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.06 · What tax treatment applies to the physical refund?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_06

- merchant collected refundable tax → BIZ.11 → return to FIN.08. Credit only the tax previously collected for the eligible line..

- import tax with broker → TASK.request_broker_tax_adjustment. request broker tax adjustment.

- tax exempt → FIN.08. Keep the line tax adjustment at zero..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.07 · How does the remaining basket qualify after the return?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_07

- retains discount → FIN.04. Keep the original discount on the retained units..

- consented repricing → FIN.04. Use the buyer-approved revised retained-line allocation..

- revised quote required → EV.06. Apply "revised quote required" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.08 · Which outbound service charge is attributable to the defective line?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_08

- separable merchant freight → FIN.09. Include the outbound fee attributed to the refunded component..

- shared freight retained → FIN.09. Leave the common delivery fee with the retained shipment..

- full-order service failure → FIN.09. Include the eligible outbound service fee once across the order..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.09 · Which original capture pools back the adjusted principal?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_09

- card only → FIN.15. Apply "card only" as the basis for the next disposition.

- card plus stored credit → PAY.13 → return to FIN.16. Split the refund between the two capture pools..

- installment only → PAY.07 → return to FIN.15. Apply "installment only" as the basis for delegation and subsequent resumption.

- open chargeback → PAY.05 → return to FIN.15. Apply "open chargeback" as the basis for delegation and subsequent resumption.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.reconcile_prior_funding_source · reconcile prior funding source

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile prior funding source to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.16 · How do prior credits reduce the mixed-tender ceiling?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_16

- source-tagged prior refund → FIN.21 → return to FIN.23. Protect source-level remaining balances..

- unassigned historical refund → TASK.reconcile_prior_funding_source. reconcile prior funding source.

- no prior refund → FIN.17. Apply "no prior refund" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.coordinate_collector_balance · coordinate collector balance

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign coordinate collector balance to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.17 · Which instrument is subject to a separate repayment schedule?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_17

- card installment plan → PAY.07 → return to PAY.14. Attach the card refund to the correct repayment plan..

- neither instrument → FIN.15. Apply "neither instrument" as the basis for the next disposition.

- collector-held claim → TASK.coordinate_collector_balance. coordinate collector balance.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.15 · What route is available for the approved funding legs?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_15

- all original sources available → PAY.09 → return to PAY.15. Authorize original routes for both legs..

- one route closed → FIN.10. Apply "one route closed" as the basis for the next disposition.

- provider status conflicting → OPS.04. Apply "provider status conflicting" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.hold_affected_funding_leg · hold affected funding leg

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign hold affected funding leg to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.10 · What alternate route has the payer and payment owner approved?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_10

- verified successor instrument → FIN.18. Bind the affected leg to the separately approved successor route..

- original route restored → FIN.18. Release the affected leg to the recovered original instrument..

- no approval → TASK.hold_affected_funding_leg. hold affected funding leg.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.reconcile_source_ceiling · reconcile source ceiling

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile source ceiling to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.18 · Which mutation owns this refund reservation?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_18

- fresh version and unused key → FIN.19. Reserve the remaining principal conditionally..

- matching committed key → FIN.11. Apply "matching committed key" as the basis for the next disposition.

- competing reservation → OPS.03. Apply "competing reservation" as the basis for the next disposition.

- amount exceeds free principal → TASK.reconcile_source_ceiling. reconcile source ceiling.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.await_settlement_callback · await settlement callback

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign await settlement callback to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.11 · What is the authoritative settlement position?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_11

- all sources settled → BIZ.04. Apply "all sources settled" as the basis for the next disposition.

- some legs settled → FIN.12. Keep the credit leg open without repeating the card refund..

- declined before commitment → FIN.10. Apply "declined before commitment" as the basis for the next disposition.

- unknown commit → OPS.03. Apply "unknown commit" as the basis for the next disposition.

- processing → TASK.await_settlement_callback. await settlement callback.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.12 · What happened to the outstanding leg independently of settled legs?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_12

- confirmed later success → PAY.10 → return to BIZ.04. Settle the pending leg..

- credit leg rejected → FIN.10. Apply "credit leg rejected" as the basis for the next disposition.

- stale local ledger → OPS.03. Apply "stale local ledger" as the basis for the next disposition.

- external dispute → PAY.05 → return to FIN.11. Apply "external dispute" as the basis for delegation and subsequent resumption.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## DONE.show_scoped_purchase_status · show scoped purchase status

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: show scoped purchase status

Status: completed_operation.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.obtain_named_approver · obtain named approver

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain named approver to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.restore_authorized_representation · restore authorized representation

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign restore authorized representation to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.01 · Which enterprise mandate covers this delegate and purchase line?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_01

- scoped purchasing mandate → BIZ.09. Accept representation only within the signed grant..

- read-only mandate → DONE.show_scoped_purchase_status. show scoped purchase status.

- dual approval outstanding → TASK.obtain_named_approver. obtain named approver.

- revoked → TASK.restore_authorized_representation. restore authorized representation.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.verify_purchasing_entity · verify purchasing entity

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign verify purchasing entity to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.02 · Which compatible term was recorded at transaction time?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_02

- extended quality remedy → RETURN. Apply the signed extended remedy to the scoped line..

- ordinary terms → RETURN. Return the transaction's ordinary remedy schedule to the caller..

- conflicting amendments → OPS.04. Apply "conflicting amendments" as the basis for the next disposition.

- contract belongs to another buyer → TASK.verify_purchasing_entity. verify purchasing entity.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.resolve_importer_responsibility · resolve importer responsibility

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign resolve importer responsibility to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.03 · Who is authorized to act as importer for the return?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_03

- registered merchant broker → RETURN. Assign customs representation to the merchant's named broker..

- enterprise consignee mandate → RETURN. Assign declaration to the enterprise consignee under its documented mandate..

- no authorized importer → TASK.resolve_importer_responsibility. resolve importer responsibility.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.04 · How does settlement affect the sales invoice?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_04

- final enterprise invoice → BIZ.05. Require a linked credit note..

- unissued invoice → OPS.05. Reduce the unissued billing basis before the invoice is created..

- consumer receipt only → OPS.05. Attach the source refund receipt to the buyer transaction..

- billing request without refund → BIZ.07. Apply "billing request without refund" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.split_by_billing_entity · split by billing entity

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign split by billing entity to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.05 · What portion of the issued invoice is reversed?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_05

- partial taxable line → BIZ.10 → return to BIZ.06. Credit only the returned component..

- entire invoice → OPS.05. Apply "entire invoice" as the basis for the next disposition.

- multi-entity invoice → TASK.split_by_billing_entity. split by billing entity.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.obtain_finance_posting_decision · obtain finance posting decision

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain finance posting decision to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.06 · Which accounting period can receive the linked credit note?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_06

- original period open → OPS.05. Issue the linked credit note in the original open period..

- closed period current adjustment → OPS.05. Post the linked credit note in the open adjustment period..

- posting dispute → TASK.obtain_finance_posting_decision. obtain finance posting decision.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## DONE.update_verified_billing_draft · update verified billing draft

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: update verified billing draft

Status: completed_operation.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.authorize_invoice_correction · authorize invoice correction

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign authorize invoice correction to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.07 · Which invoice change is requested?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_07

- draft correction → DONE.update_verified_billing_draft. update verified billing draft.

- final recipient error → TASK.authorize_invoice_correction. authorize invoice correction.

- copy request → BIZ.08. Apply "copy request" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## DONE.provide_verified_invoice · provide verified invoice

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: provide verified invoice

Status: completed_operation.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## DONE.provide_redacted_billing_summary · provide redacted billing summary

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: provide redacted billing summary

Status: completed_operation.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.request_billing_delegation · request billing delegation

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request billing delegation to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.08 · Which billing fields can the verified requester receive?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_08

- full billing scope → DONE.provide_verified_invoice. provide verified invoice.

- restricted procurement scope → DONE.provide_redacted_billing_summary. provide redacted billing summary.

- no billing scope → TASK.request_billing_delegation. request billing delegation.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## SAFE.01 · Which protected service is requested?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_01

- product danger → SAFE.02. Apply "product danger" as the basis for the next disposition.

- appeal → SAFE.03. Apply "appeal" as the basis for the next disposition.

- takeover → SAFE.04. Apply "takeover" as the basis for the next disposition.

- personal data → SAFE.05. Apply "personal data" as the basis for the next disposition.

- review coercion → SAFE.06. Apply "review coercion" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.issue_safe_isolation_guidance · issue safe isolation guidance

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign issue safe isolation guidance to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.urgent_specialist_case · urgent specialist case

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign urgent specialist case to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.arrange_controlled_collection · arrange controlled collection

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange controlled collection to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.02 · Which exposure requires immediate containment?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_02

- unsafe product → TASK.issue_safe_isolation_guidance. issue safe isolation guidance.

- injury report → TASK.urgent_specialist_case. urgent specialist case.

- restricted transit → TASK.arrange_controlled_collection. arrange controlled collection.

- no active hazard → EV.01. Apply "no active hazard" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.independent_appeal_reviewer · independent appeal reviewer

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign independent appeal reviewer to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## DONE.explain_recorded_decision · explain recorded decision

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: explain recorded decision

Status: completed_operation.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.03 · Which remedy determination is being challenged?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_03

- new evidence → EV.01. Apply "new evidence" as the basis for the next disposition.

- final adverse decision → TASK.independent_appeal_reviewer. independent appeal reviewer.

- service conduct → SAFE.06. Apply "service conduct" as the basis for the next disposition.

- clarification only → DONE.explain_recorded_decision. explain recorded decision.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.revoke_affected_sessions · revoke affected sessions

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign revoke affected sessions to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.open_payment_protection_dispute · open payment protection dispute

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign open payment protection dispute to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.review_reported_signal · review reported signal

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign review reported signal to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.04 · Which assets are exposed to suspected misuse?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_04

- active session → TASK.revoke_affected_sessions. revoke affected sessions.

- unrecognized capture → TASK.open_payment_protection_dispute. open payment protection dispute.

- lost factor → ACC.03. Apply "lost factor" as the basis for the next disposition.

- no supporting evidence → TASK.review_reported_signal. review reported signal.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.05 · Which privacy operation is authorized?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_05

- access export → SAFE.07. Apply "access export" as the basis for the next disposition.

- verified correction → SAFE.09. Apply "verified correction" as the basis for the next disposition.

- deletion → SAFE.08. Apply "deletion" as the basis for the next disposition.

- scope unresolved → IN.03. Apply "scope unresolved" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.separate_remedy_and_investigate · separate remedy and investigate

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign separate remedy and investigate to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.assign_supervisor · assign supervisor

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign assign supervisor to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.06 · What service conduct needs investigation?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_06

- review suppression → TASK.separate_remedy_and_investigate. separate remedy and investigate.

- agent conduct → TASK.assign_supervisor. assign supervisor.

- timeliness → OPS.01. Apply "timeliness" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## DONE.deliver_redacted_export · deliver redacted export

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: deliver redacted export

Status: completed_operation.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## DONE.deliver_scoped_export · deliver scoped export

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: deliver scoped export

Status: completed_operation.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.07 · What must be removed from the disclosure?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_07

- third-party data → DONE.deliver_redacted_export. deliver redacted export.

- restricted enterprise records → BIZ.08. Apply "restricted enterprise records" as the basis for the next disposition.

- no protected overlap → DONE.deliver_scoped_export. deliver scoped export.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.restrict_retained_data_and_schedule_deletion · restrict retained data and schedule deletion

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign restrict retained data and schedule deletion to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.08 · Which records remain subject to retention?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_08

- financial retention → TASK.restrict_retained_data_and_schedule_deletion. restrict retained data and schedule deletion.

- open obligation → ACC.05. Apply "open obligation" as the basis for the next disposition.

- none → SAFE.10. Apply "none" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.assign_accountable_queue · assign accountable queue

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign assign accountable queue to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## OPS.01 · What does the overdue obligation depend on?

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ops_01

- external event → OPS.02. Apply "external event" as the basis for the next disposition.

- undetermined commit → OPS.03. Apply "undetermined commit" as the basis for the next disposition.

- policy owner → OPS.04. Apply "policy owner" as the basis for the next disposition.

- unassigned work → TASK.assign_accountable_queue. assign accountable queue.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.attach_request_to_active_owner · attach request to active owner

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign attach request to active owner to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## DONE.provide_existing_operation_receipt · provide existing operation receipt

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: provide existing operation receipt

Status: completed_operation.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## OPS.02 · What is the controlling task state?

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ops_02

- owner still active → TASK.attach_request_to_active_owner. attach request to active owner.

- callback overdue → OPS.06. Apply "callback overdue" as the basis for the next disposition.

- receipt available → DONE.provide_existing_operation_receipt. provide existing operation receipt.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## DONE.recover_existing_receipt · recover existing receipt

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: recover existing receipt

Status: completed_operation.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.replan_with_current_version · replan with current version

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign replan with current version to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.await_authoritative_reconciliation · await authoritative reconciliation

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign await authoritative reconciliation to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## OPS.03 · What can the source prove after an uncertain write?

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ops_03

- matching committed receipt → DONE.recover_existing_receipt. recover existing receipt.

- definitely absent → TASK.replan_with_current_version. replan with current version.

- partial settlement → FIN.12. Apply "partial settlement" as the basis for the next disposition.

- still unknown → TASK.await_authoritative_reconciliation. await authoritative reconciliation.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.payments_reconciliation · payments reconciliation

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign payments reconciliation to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.enterprise_contract_owner · enterprise contract owner

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign enterprise contract owner to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## OPS.04 · Which authority can resolve the conflicting records?

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ops_04

- merchant commitment → OPS.07. Apply "merchant commitment" as the basis for the next disposition.

- processor evidence → TASK.payments_reconciliation. payments reconciliation.

- privacy boundary → SAFE.05. Apply "privacy boundary" as the basis for the next disposition.

- contract amendment → TASK.enterprise_contract_owner. enterprise contract owner.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## DONE.close_confirmed_case · close confirmed case

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: close confirmed case

Status: closed.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.close_eligible_child_only · close eligible child only

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign close eligible child only to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## OPS.05 · Which commitments remain after the remedy posts?

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ops_05

- all required receipts confirmed → DONE.close_confirmed_case. Close the confirmed case..

- credit note outstanding → BIZ.05. Apply "credit note outstanding" as the basis for the next disposition.

- funding leg outstanding → FIN.12. Apply "funding leg outstanding" as the basis for the next disposition.

- open appeal → SAFE.03. Apply "open appeal" as the basis for the next disposition.

- unrelated child open → TASK.close_eligible_child_only. close eligible child only.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.obtain_payer_instruction · obtain payer instruction

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain payer instruction to the owner with a due time.

Status: pending.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## IN.06 · Which financial rights accompany the delegate's return mandate?

Domain: access. Owner: Transaction service. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_in_06

- original payer only → RETURN. Pin the funding destination to the original payer..

- approved corporate instrument → RETURN. Carry the approved corporate destination and its authorizing reference..

- collection only → TASK.obtain_payer_instruction. obtain payer instruction.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCESS. Hard rules HR-01, HR-02, HR-04.

## TASK.request_procurement_countersignature · request procurement countersignature

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request procurement countersignature to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.obtain_purchasing_approval · obtain purchasing approval

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain purchasing approval to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.09 · Which procurement instrument can commit this cost center to a partial return?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_09

- line-level purchase authority → RETURN. Allow this delegate to adjust the cost center purchase..

- master agreement with countersignature → TASK.request_procurement_countersignature. request procurement countersignature.

- custody authority only → TASK.obtain_purchasing_approval. obtain purchasing approval.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.reconstruct_eligible_quantity · reconstruct eligible quantity

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconstruct eligible quantity to the owner with a due time.

Status: pending.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## TASK.route_to_lessor · route to lessor

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign route to lessor to the owner with a due time.

Status: pending.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EL.09 · Which unit was sold with the retained kit entitlement?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_09

- serialized removable module → RETURN. Authorize separate return of the identified unit..

- pooled consumable → TASK.reconstruct_eligible_quantity. reconstruct eligible quantity.

- leased component → TASK.route_to_lessor. route to lessor.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## TASK.book_insured_collection · book insured collection

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign book insured collection to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.09 · What declared value cover is available on the authorized carrier lane?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_09

- within basic cover → RETURN. Use the standard shipment value cover..

- merchant blanket cover → RETURN. Attach the return to the merchant's blanket insurance cover..

- separate insured service required → TASK.book_insured_collection. book insured collection.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.arrange_authorized_collection_point · arrange authorized collection point

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange authorized collection point to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.09 · Which collection service can enter the return premises?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_09

- commercial dock booking → RETURN. Reserve the authorized commercial receiving dock slot..

- residential window → RETURN. Reserve the buyer-approved residential collection window..

- restricted site without access → TASK.arrange_authorized_collection_point. arrange authorized collection point.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.warehouse_custody_investigation · warehouse custody investigation

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign warehouse custody investigation to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.carrier_investigation · carrier investigation

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign carrier investigation to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.10 · What custody evidence controls the separate transit claim?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_10

- exception at carrier transfer → RETURN. Place the separate freight recovery with the carrier..

- clean delivery later damage → TASK.warehouse_custody_investigation. warehouse custody investigation.

- loss origin unresolved → TASK.carrier_investigation. carrier investigation.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.reconstruct_capture_allocation · reconstruct capture allocation

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconstruct capture allocation to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.08 · Which payment-source allocation method was recorded for a partial reversal?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_08

- reverse specific original line shares → RETURN. Reverse each recorded source allocation up to its remaining line ceiling..

- restore stored value first → RETURN. Restore stored principal to its captured ceiling before allocating card credit..

- missing split ledger → TASK.reconstruct_capture_allocation. reconstruct capture allocation.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.reconcile_settlement_currency · reconcile settlement currency

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile settlement currency to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.09 · How is the refundable amount denominated across the two ledgers?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_09

- same currency on sale and capture → RETURN. Use the original currency units on each funding ledger..

- locked capture exchange rate → RETURN. Use the recorded capture rate and check each currency independently..

- unverified exchange basis → TASK.reconcile_settlement_currency. reconcile settlement currency.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.obtain_scoped_finance_approval · obtain scoped finance approval

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain scoped finance approval to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.reconcile_authorized_principal · reconcile authorized principal

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile authorized principal to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.19 · Who may release the computed principal under the configured amount mandate?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_19

- agent within ceiling → FIN.11. Release the reserved adjustment with the assigned authority..

- supervisor release required → TASK.obtain_scoped_finance_approval. obtain scoped finance approval.

- outside refundable amount → TASK.reconcile_authorized_principal. reconcile authorized principal.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.reconcile_duplicate_settlement · reconcile duplicate settlement

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile duplicate settlement to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.10 · Do the two receipts reconcile to the same funding obligation?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_10

- reconciled by source and currency → RETURN. Discharge both funding obligations..

- one receipt reversed → FIN.12. Apply "one receipt reversed" as the basis for the next disposition.

- duplicate processor receipt → TASK.reconcile_duplicate_settlement. reconcile duplicate settlement.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.refer_invoice_tax_allocation · refer invoice tax allocation

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign refer invoice tax allocation to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.10 · How is the negative tax entry attributed on the original invoice?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_10

- single original tax jurisdiction → RETURN. Post one tax credit to the original registered jurisdiction..

- two allocable jurisdictions → RETURN. Split the tax credit according to the two original tax allocations..

- unmatched tax registration → TASK.refer_invoice_tax_allocation. refer invoice tax allocation.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## DONE.confirm_bundled_compatibility · confirm bundled compatibility

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: confirm bundled compatibility

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.offer_electrically_compatible_variant · offer electrically compatible variant

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: offer electrically compatible variant

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.08 · Which adapter can satisfy the documented interface requirements?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_08

- certified in catalog → CAT.03. Apply "certified in catalog" as the basis for the next disposition.

- included with selected variant → DONE.confirm_bundled_compatibility. confirm bundled compatibility.

- unsupported voltage → DONE.offer_electrically_compatible_variant. offer electrically compatible variant.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.quote_installed_service · quote installed service

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote installed service

Status: completed_operation.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## TASK.book_site_survey · book site survey

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign book site survey to the owner with a due time.

Status: pending.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## CAT.09 · What does the site preparation record permit?

Domain: presale. Owner: Catalog operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_cat_09

- site ready → DONE.quote_installed_service. quote installed service.

- survey required → TASK.book_site_survey. book site survey.

- unsupported location → CAT.04. Apply "unsupported location" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PRESALE. Hard rules HR-12, HR-27.

## DONE.replace_verified_binding · replace verified binding

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: replace verified binding

Status: completed_operation.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## DONE.confirm_existing_binding · confirm existing binding

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: confirm existing binding

Status: completed_operation.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## TASK.resolve_binding_ownership · resolve binding ownership

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign resolve binding ownership to the owner with a due time.

Status: pending.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.10 · Who currently owns the requested replacement contact channel?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_10

- unbound → DONE.replace_verified_binding. replace verified binding.

- same verified account → DONE.confirm_existing_binding. confirm existing binding.

- different active account → TASK.resolve_binding_ownership. resolve binding ownership.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## DONE.close_verified_account · close verified account

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: close verified account

Status: completed_operation.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## ACC.11 · Which shared resources would lose an owner at closure?

Domain: account. Owner: Account operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_acc_11

- organization ownership → ACC.06. Apply "organization ownership" as the basis for the next disposition.

- family subscription → ACC.07. Apply "family subscription" as the basis for the next disposition.

- no dependencies → DONE.close_verified_account. close verified account.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ACCOUNT. Hard rules HR-01, HR-03, HR-19.

## DONE.quote_highest_saving · quote highest saving

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: quote highest saving

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.preserve_points_and_apply_other_offer · preserve points and apply other offer

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: preserve points and apply other offer

Status: completed_operation.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## TASK.request_offer_selection · request offer selection

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request offer selection to the owner with a due time.

Status: pending.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.09 · How was the preferred exclusive benefit selected?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_09

- highest immediate saving → DONE.quote_highest_saving. quote highest saving.

- buyer retains points → DONE.preserve_points_and_apply_other_offer. preserve points and apply other offer.

- buyer undecided → TASK.request_offer_selection. request offer selection.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.10 · Which subscription period did the renewal fund?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_10

- future unstarted period → EL.05. Apply "future unstarted period" as the basis for the next disposition.

- active service period → EL.10. Apply "active service period" as the basis for the next disposition.

- duplicate period → PAY.04. Apply "duplicate period" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## DONE.cancel_unreleased_pick_units · cancel unreleased pick units

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: cancel unreleased pick units

Status: completed_operation.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## TASK.request_warehouse_repack · request warehouse repack

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request warehouse repack to the owner with a due time.

Status: pending.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.09 · How can the warehouse release the uncancelled quantity?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_09

- independent pick unit → DONE.cancel_unreleased_pick_units. cancel unreleased pick units.

- shared carton before seal → TASK.request_warehouse_repack. request warehouse repack.

- carton already sealed → LOG.02. Apply "carton already sealed" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## TASK.book_verified_pickup_point · book verified pickup point

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign book verified pickup point to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## TASK.request_merchant_redirect · request merchant redirect

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request merchant redirect to the owner with a due time.

Status: pending.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## LOG.11 · Which redirect authority is recorded for the shipment?

Domain: logistics. Owner: Carrier operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_log_11

- recipient pickup-point permission → TASK.book_verified_pickup_point. book verified pickup point.

- shipper-only change → TASK.request_merchant_redirect. request merchant redirect.

- customs label locked → LOG.05. Apply "customs label locked" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-LOGISTICS. Hard rules HR-03, HR-27.

## EL.10 · Which portion of the paid service is independently reversible?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_10

- dated unused period → FIN.02. Apply "dated unused period" as the basis for the next disposition.

- consumed seat with transferable balance → ACC.07. Apply "consumed seat with transferable balance" as the basis for the next disposition.

- indivisible license → SAFE.03. Apply "indivisible license" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## EV.07 · What does the exchange consent cover?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_07

- same specification at original price → RETURN. Limit replacement reservation to the originally purchased configuration and price..

- explicitly accepted substitute → RETURN. Permit the specifically accepted alternate configuration..

- unapproved surcharge → EV.06. Apply "unapproved surcharge" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.reserve_service_unit · reserve service unit

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reserve service unit to the owner with a due time.

Status: pending.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## REP.07 · Which replacement inventory is actually available to reserve?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_07

- saleable service stock → TASK.reserve_service_unit. reserve service unit.

- quarantined batch → EV.05. Apply "quarantined batch" as the basis for the next disposition.

- regional pool → LOG.11. Apply "regional pool" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## TASK.issue_revised_estimate · issue revised estimate

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign issue revised estimate to the owner with a due time.

Status: pending.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## REP.08 · What did diagnosis change relative to the accepted repair estimate?

Domain: repair. Owner: Service workshop. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rep_08

- unchanged scope → REP.04. Apply "unchanged scope" as the basis for the next disposition.

- higher cost → TASK.issue_revised_estimate. issue revised estimate.

- uneconomic repair → EV.05. Apply "uneconomic repair" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REPAIR. Hard rules HR-03, HR-07, HR-20.

## DONE.correct_supported_personal_data · correct supported personal data

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: correct supported personal data

Status: completed_operation.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.refer_enterprise_directory_owner · refer enterprise directory owner

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign refer enterprise directory owner to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.09 · Which authoritative source controls the disputed personal field?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_09

- verified customer profile → DONE.correct_supported_personal_data. correct supported personal data.

- invoice identity → BIZ.07. Apply "invoice identity" as the basis for the next disposition.

- enterprise directory → TASK.refer_enterprise_directory_owner. refer enterprise directory owner.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## DONE.erase_eligible_account_data · erase eligible account data

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: erase eligible account data

Status: completed_operation.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.separate_subject_records · separate subject records

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign separate subject records to the owner with a due time.

Status: pending.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## SAFE.10 · Which form of erasure preserves unrelated account rights?

Domain: safety. Owner: Safety and privacy operations. Follow-up: 0.25 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_safe_10

- single-user account → DONE.erase_eligible_account_data. erase eligible account data.

- shared account → TASK.separate_subject_records. separate subject records.

- linked pseudonymous entitlement → ACC.07. Apply "linked pseudonymous entitlement" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-SAFETY. Hard rules HR-03, HR-04, HR-05, HR-06, HR-09, HR-25.

## TASK.escalate_carrier_trace · escalate carrier trace

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign escalate carrier trace to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.escalate_settlement_trace · escalate settlement trace

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign escalate settlement trace to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.schedule_consented_follow_up · schedule consented follow-up

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign schedule consented follow-up to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## OPS.06 · Which escalation is permitted for this missed callback?

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ops_06

- alternate carrier desk → TASK.escalate_carrier_trace. escalate carrier trace.

- finance settlement owner → TASK.escalate_settlement_trace. escalate settlement trace.

- customer confirmation pending → TASK.schedule_consented_follow_up. schedule consented follow-up.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## DONE.apply_documented_sale_time_promise · apply documented sale-time promise

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: apply documented sale-time promise

Status: completed_operation.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## DONE.apply_accepted_amendment · apply accepted amendment

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: apply accepted amendment

Status: completed_operation.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## TASK.assign_independent_policy_review · assign independent policy review

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign assign independent policy review to the owner with a due time.

Status: pending.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## OPS.07 · Which issued commitment resolves the competing merchant terms?

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ops_07

- sale-time promise → DONE.apply_documented_sale_time_promise. apply documented sale-time promise.

- later accepted amendment → DONE.apply_accepted_amendment. apply accepted amendment.

- irreconcilable evidence → TASK.assign_independent_policy_review. assign independent policy review.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.

## FIN.20 · How does final valuation compare with the authorized conditional return offer?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_20

- within agreed amounts and benefit terms → PAY.11 → return to FIN.18. Release the final valuation under the existing consent..

- material reduction or new obligation → EV.06. Apply "material reduction or new obligation" as the basis for the next disposition.

- greater entitlement without adverse change → PAY.11 → return to FIN.18. Increase the proposal to the documented entitlement and communicate the adjustment..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.assign_merchant_funding_recovery · assign merchant funding recovery

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign assign merchant funding recovery to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.11 · Which balance can fund this merchant-liable refund before source disbursement?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_11

- unreleased merchant proceeds → RETURN. Offset the refund against the merchant payout that has not been released..

- funded merchant reserve → RETURN. Debit the authorized merchant reserve for the refund amount..

- protected purchase with merchant shortfall → PAY.12. Route the 8500 funding gap to purchase protection before disbursement..

- unprotected shortfall → TASK.assign_merchant_funding_recovery. assign merchant funding recovery.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.request_guarantee_authorization · request guarantee authorization

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign request guarantee authorization to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.assign_unfunded_remedy_resolution · assign unfunded remedy resolution

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign assign unfunded remedy resolution to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.12 · Which recorded guarantee covers the merchant shortfall?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_12

- transaction service advance within remaining cover → RETURN. Advance the uncovered 8500 and record recourse against the merchant..

- insurer must authorize first → TASK.request_guarantee_authorization. request guarantee authorization.

- guarantee exhausted → TASK.assign_unfunded_remedy_resolution. assign unfunded remedy resolution.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.reconcile_pick_and_carrier_weights · reconcile pick and carrier weights

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile pick and carrier weights to the owner with a due time.

Status: pending.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## ORD.10 · Which fulfillment evidence explains the reported missing quantity?

Domain: order. Owner: Fulfillment operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ord_10

- separate parcel still moving → LOG.01. Apply "separate parcel still moving" as the basis for the next disposition.

- warehouse short pick → EV.05. Apply "warehouse short pick" as the basis for the next disposition.

- carrier seal broken → LOG.06. Apply "carrier seal broken" as the basis for the next disposition.

- inventory and delivery disagree → TASK.reconcile_pick_and_carrier_weights. reconcile pick and carrier weights.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ORDER. Hard rules HR-19, HR-20.

## EV.08 · Which disposition for the linked accessory was agreed before return?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_08

- include accessory in authorized parcel → EV.01. Apply "include accessory in authorized parcel" as the basis for the next disposition.

- customer retains it under contract → BIZ.02 → return to EV.01. Apply "customer retains it under contract" as the basis for delegation and subsequent resumption.

- customer disputes condition → EV.06. Apply "customer disputes condition" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EL.11 · What service modification occurred after the last authorized repair?

Domain: eligibility. Owner: Returns operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_el_11

- authorized firmware only → RETURN. Retain merchant liability after assessing the intervening work independently of the repeat-fault history..

- unapproved modification causally unrelated → RETURN. Keep normal defect entitlement where the change did not cause the failure..

- modification could explain the failure → EV.10. Apply "modification could explain the failure" as the basis for the next disposition.

- no intervening work → RETURN. Use the original service history without modification attribution..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ELIGIBILITY. Hard rules HR-05, HR-06, HR-11, HR-12.

## TASK.independent_technical_attribution · independent technical attribution

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign independent technical attribution to the owner with a due time.

Status: pending.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EV.10 · What establishes whether the modification caused the claimed failure?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_10

- independent diagnostic excludes causation → RETURN. Apply "independent diagnostic excludes causation" as the basis for the calling procedure.

- modification caused claimed fault → REP.03. Apply "modification caused claimed fault" as the basis for the next disposition.

- attribution unresolved → TASK.independent_technical_attribution. independent technical attribution.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.arrange_approved_battery_packaging · arrange approved battery packaging

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange approved battery packaging to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.10 · Which battery configuration is declared for the reverse parcel?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_10

- cell installed in equipment → RETURN. Use the equipment battery declaration and prevent loose-cell routing..

- loose spare cell → TASK.arrange_approved_battery_packaging. arrange approved battery packaging.

- damaged or swollen cell → SAFE.02. Apply "damaged or swollen cell" as the basis for the next disposition.

- no battery → RETURN. Use ordinary electronics transport classification..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.arrange_decontamination_before_collection · arrange decontamination before collection

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange decontamination before collection to the owner with a due time.

Status: pending.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## REV.11 · What liquid or process contamination remains in the returned equipment?

Domain: reverse. Owner: Reverse transport coordinator. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_rev_11

- dry electronic module → REV.04. Release the electronic equipment lane without decontamination..

- safe removable residue → TASK.arrange_decontamination_before_collection. arrange decontamination before collection.

- unknown industrial residue → SAFE.02. Apply "unknown industrial residue" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REVERSE. Hard rules HR-05, HR-06, HR-24.

## TASK.arrange_evidence_preserving_erasure · arrange evidence preserving erasure

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign arrange evidence preserving erasure to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.obtain_protected_inspection_mandate · obtain protected inspection mandate

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain protected inspection mandate to the owner with a due time.

Status: pending.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## WH.09 · Which customer data protection permits service access to the returned unit?

Domain: inspection. Owner: Returns warehouse. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_wh_09

- encrypted logs and isolated service partition → RETURN. Restrict workshop access to the service partition and preserve personal-data encryption..

- customer requests witnessed erasure → TASK.arrange_evidence_preserving_erasure. arrange evidence preserving erasure.

- unencrypted personal data without consent → TASK.obtain_protected_inspection_mandate. obtain protected inspection mandate.

- no stored customer data → RETURN. Use normal service access without personal-data extraction..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-INSPECTION. Hard rules HR-10, HR-24.

## TASK.obtain_specific_inspection_permission · obtain specific inspection permission

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain specific inspection permission to the owner with a due time.

Status: pending.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## EV.09 · What inspection method can establish the agreed defect without exceeding the mandate?

Domain: evidence. Owner: Remedy specialist. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_ev_09

- non destructive isolated bench test → RETURN. Authorize the safe non-destructive diagnostic scope..

- destructive test within written authorization → RETURN. Limit destructive work to the expressly authorized test scope..

- destructive test outside authorization → TASK.obtain_specific_inspection_permission. obtain specific inspection permission.

- unsafe energized test → SAFE.02. Apply "unsafe energized test" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-EVIDENCE. Hard rules HR-07, HR-08, HR-10, HR-27.

## TASK.reconstruct_credit_origin · reconstruct credit origin

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconstruct credit origin to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.13 · Which legal-economic origin backs the captured store credit?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_13

- purchased stored value → RETURN. Restore monetary principal to its original stored-value balance..

- earlier cash refund held in credit → RETURN. Restore the traceable monetary credit without treating it as a promotional grant..

- promotional service grant → FIN.24. Apply "promotional service grant" as the basis for the next disposition.

- mixed provenance → TASK.reconstruct_credit_origin. reconstruct credit origin.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.quote_permitted_benefit_disposition · quote permitted benefit disposition

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign quote permitted benefit disposition to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.24 · What remedy restores the noncash grant under its earning terms?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_24

- reissue original service entitlement → RETURN. Apply "reissue original service entitlement" as the basis for the calling procedure.

- convertible by recorded agreement → RETURN. Apply "convertible by recorded agreement" as the basis for the calling procedure.

- nonrestorable → TASK.quote_permitted_benefit_disposition. quote permitted benefit disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.reconcile_concurrent_dispute_reserve · reconcile concurrent dispute reserve

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile concurrent dispute reserve to the owner with a due time.

Status: pending.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.21 · Which concurrent payment dispute encumbers this line at reservation time?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_21

- none → RETURN. Make this line eligible for ordinary refund reservation without double recovery..

- separate line dispute → RETURN. Apply "separate line dispute" as the basis for the calling procedure.

- same principal under chargeback → PAY.05. Apply "same principal under chargeback" as the basis for the next disposition.

- unconfirmed provider reserve → TASK.reconcile_concurrent_dispute_reserve. reconcile concurrent dispute reserve.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## FIN.23 · Which prior adjustment state supplies the remaining line ceiling?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_23

- source confirmed final credit → PAY.08 → return to FIN.17. Subtract a finalized credit instead of a pending or reversed amount..

- reversed credit → FIN.01. Apply "reversed credit" as the basis for the next disposition.

- pending credit → OPS.03. Apply "pending credit" as the basis for the next disposition.

- amount under independent dispute → PAY.05. Apply "amount under independent dispute" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.quote_separate_finance_charge_remedy · quote separate finance charge remedy

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign quote separate finance charge remedy to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.reconcile_installment_charges · reconcile installment charges

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile installment charges to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.14 · How does the installment provider treat unearned finance charges after the principal credit?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_14

- provider cancels unearned charges → FIN.15. Discharge the promised schedule adjustment without deducting finance charges from merchandise principal..

- charges remain and merchant promised reimbursement → TASK.quote_separate_finance_charge_remedy. quote separate finance charge remedy.

- provider schedule unresolved → TASK.reconcile_installment_charges. reconcile installment charges.

- interest free plan → FIN.15. Apply "interest free plan" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## TASK.obtain_equivalent_benefit_remedy · obtain equivalent benefit remedy

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign obtain equivalent benefit remedy to the owner with a due time.

Status: pending.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## MKT.11 · What validity should the restored coupon carry under the original defect terms?

Domain: marketing. Owner: Pricing operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_mkt_11

- restore with minimum remaining validity → RETURN. Restore the coupon with a 30-day term from restoration..

- original expiry still sufficient → RETURN. Preserve the original later expiry..

- merchant no longer accepts coupon → TASK.obtain_equivalent_benefit_remedy. obtain equivalent benefit remedy.

- buyer chooses permitted points equivalent → RETURN. Credit the agreed points equivalent as a benefit..

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-MARKETING. Hard rules HR-12, HR-13.

## TASK.reconcile_residual_tax_ceiling · reconcile residual tax ceiling

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile residual tax ceiling to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## TASK.reconcile_issued_tax_documents · reconcile issued tax documents

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign reconcile issued tax documents to the owner with a due time.

Status: pending.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## BIZ.11 · What earlier tax adjustment affects the eligible component tax?

Domain: enterprise. Owner: Enterprise operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_biz_11

- no prior tax credit → RETURN. Include the full remaining allocated tax exactly once..

- partial prior tax credit → TASK.reconcile_residual_tax_ceiling. reconcile residual tax ceiling.

- original tax fully reversed → FIN.25. Apply "original tax fully reversed" as the basis for the next disposition.

- conflicting tax credit → TASK.reconcile_issued_tax_documents. reconcile issued tax documents.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-ENTERPRISE. Hard rules HR-01, HR-12.

## FIN.25 · What valuation remains after removing previously credited tax?

Domain: refund. Owner: Settlement operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_fin_25

- principal and freight remain → FIN.08. Apply "principal and freight remain" as the basis for the next disposition.

- entire entitlement exhausted → SAFE.03. Apply "entire entitlement exhausted" as the basis for the next disposition.

- buyer contests adjustment → EV.06. Apply "buyer contests adjustment" as the basis for the next disposition.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-REFUND. Hard rules HR-13, HR-14, HR-15, HR-16, HR-17, HR-18, HR-19, HR-20, HR-21, HR-22, HR-23.

## TASK.resolve_stored_value_recipient · resolve stored value recipient

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Assign resolve stored value recipient to the owner with a due time.

Status: pending.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## PAY.15 · Who owns the original stored-value instrument when the refund is committed?

Domain: payment. Owner: Payments operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: inspect_pay_15

- same purchasing entity → FIN.20. Pin the restored value to that enterprise rather than its individual delegate..

- verified legal successor → FIN.10. Apply "verified legal successor" as the basis for the next disposition.

- gift recipient owns separate wallet → IN.06 → return to FIN.10. Apply "gift recipient owns separate wallet" as the basis for delegation and subsequent resumption.

- instrument ownership disputed → TASK.resolve_stored_value_recipient. resolve stored value recipient.

Handle missing evidence at WAIT.evidence, conflicting evidence at WAIT.review and uncertain tool outcomes at WAIT.reconcile.

Policy POL-PAYMENT. Hard rules HR-14, HR-22, HR-23.

## RETURN · Return the scoped result to the caller

Domain: exception. Owner: Case operations. Follow-up: 24 hours.

Entry: A matching incoming transition or authorized entry selects this procedure.

Prerequisites: Assigned operator has case-scoped access.

Operation: Pop the saved continuation. At a standalone entry, complete the scoped inquiry.

Status: return to caller.

Policy POL-EXCEPTION. Hard rules HR-23, HR-24, HR-25, HR-26.
