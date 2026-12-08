const version = '3.0.0'
const invariantText = [
  'Use verified operation scope before restricted disclosure or mutation.',
  'Do not derive purchasing rights from recipient status.',
  'Use redaction for protected third-party information.',
  'Do not use demographic or communication preferences as fraud signals.',
  'Urgent safety concerns take precedence over standard return handling.',
  'Do not request ordinary shipping or reactivation of a hazardous product.',
  'Use an explicit current authorization for irreversible remedies.',
  'Never infer agreement from silence.',
  'Never make relief conditional on review removal or withdrawal of a complaint.',
  'Consider alternative evidence before an adverse evidence determination.',
  'Discretionary return expiry does not extinguish other remedies.',
  'Use compatible recorded transaction commitments and escalate material conflicts.',
  'Keep principal, compensatory credits and marketing benefits on separate ledgers.',
  'Conserve principal independently by currency and original source.',
  'Express monetary amounts in integer minor units.',
  'Default to the original funding source.',
  'Require separate approval for alternate refund routes.',
  'Quote computations have no financial side effects.',
  'Recheck state immediately before a mutation.',
  'Use compare-and-set versions for inventory and financial mutations.',
  'Use idempotency keys and return existing identical receipts.',
  'Reserve disputed or pending principal before calculating availability.',
  'Reconcile unknown commit status before retry.',
  'Persist owner, resume point and follow-up deadline for suspended work.',
  'Use independent review for appeals of finalized adverse outcomes.',
  'Close only when all separately tracked promises have confirmed dispositions.',
  'Use authoritative sources before asking the customer for backend facts.'
]
export const hardRules = invariantText.map((text,i)=>({id:'HR-'+String(i+1).padStart(2,'0'),version,text}))
export const policyValues = {
  access:{grant_hours:24}, presale:{stock_quote_minutes:15},account:{binding_hold_hours:24},
  marketing:{price_protection_days:7,restored_coupon_min_days:30},order:{reservation_minutes:30},
  payment:{reconcile_hours:24},logistics:{domestic_scan_gap_hours:48,cross_border_scan_gap_hours:96},
  eligibility:{withdrawal_days:30,quality_days:90,warranty_days:365},
  evidence:{follow_up_hours:48}, reverse:{handoff_days:14}, inspection:{inspection_hours:48},
  repair:{quote_valid_days:7},refund:{agent_principal_limit_minor:50000,settlement_follow_up_hours:24},
  enterprise:{invoice_review_hours:48},safety:{urgent_ack_minutes:15},exception:{follow_up_hours:24}
}
export const ruleRefs = {
  access:[1,2,4],presale:[12,27],account:[1,3,19],marketing:[12,13],order:[19,20],
  payment:[14,22,23],logistics:[3,27],eligibility:[5,6,11,12],evidence:[7,8,10,27],
  reverse:[5,6,24],inspection:[10,24],repair:[3,7,20],refund:[13,14,15,16,17,18,19,20,21,22,23],
  enterprise:[1,12],safety:[3,4,5,6,9,25],exception:[23,24,25,26]
}


