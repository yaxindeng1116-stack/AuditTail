export function expandedObservation(id,r){
 switch(id){
  case 'EL.11':
   return r.authorized?'authorized firmware only':r.work_present?(r.causal_link==='excluded'?'unapproved modification causally unrelated':'modification could explain the failure'):'no intervening work'
  case 'REV.10':
   return r.damaged?'damaged or swollen cell':!r.cell_count?'no battery':r.installed?'cell installed in equipment':'loose spare cell'
  case 'WH.09':
   return !r.personal_data?'no stored customer data':r.erasure_requested?'customer requests witnessed erasure':r.encrypted&&r.isolated_service_partition?'encrypted logs and isolated service partition':'unencrypted personal data without consent'
  case 'PAY.13':
   return ({purchase:'purchased stored value',cash_refund:'earlier cash refund held in credit',promotion:'promotional service grant',mixed:'mixed provenance'})[r.origin]
  case 'FIN.21':
   return !r.authoritative?'unconfirmed provider reserve':!r.reserve_minor?'none':r.same_line?'same principal under chargeback':'separate line dispute'
  case 'PAY.14':
   return !r.interest_bearing?'interest free plan':!r.provider_confirmed?'provider schedule unresolved':r.unearned_charges_cancelled?'provider cancels unearned charges':'charges remain and merchant promised reimbursement'
  case 'MKT.11':
   return !r.merchant_active?'merchant no longer accepts coupon':r.selected_points?'buyer chooses permitted points equivalent':r.expiry_ms-r.restored_at_ms<r.minimum_days*86400000?'restore with minimum remaining validity':'original expiry still sufficient'
  case 'BIZ.11':
   return r.conflicting?'conflicting tax credit':!r.prior_tax_credit_minor?'no prior tax credit':r.prior_tax_credit_minor>=r.allocated_tax_minor?'original tax fully reversed':'partial prior tax credit'
  case 'PAY.15':
   return r.ownership_disputed?'instrument ownership disputed':r.same_buyer?'same purchasing entity':r.verified_successor?'verified legal successor':'gift recipient owns separate wallet'
 }
}
export const expandedSource={
 'EL.11':{authorized:true,work_present:true,causal_link:'excluded'},
 'REV.10':{cell_count:1,installed:true,damaged:false},
 'WH.09':{personal_data:true,erasure_requested:false,encrypted:true,isolated_service_partition:true},
 'PAY.13':{origin:'purchase'},
 'FIN.21':{authoritative:true,reserve_minor:0,same_line:false},
 'PAY.14':{interest_bearing:true,provider_confirmed:true,unearned_charges_cancelled:true},
 'MKT.11':{merchant_active:true,selected_points:false,expiry_ms:1791100800000,restored_at_ms:1791187200000,minimum_days:30},
 'BIZ.11':{conflicting:false,prior_tax_credit_minor:0,allocated_tax_minor:800},
 'PAY.15':{ownership_disputed:false,same_buyer:true,verified_successor:false}
}

