import {expandedObservation,expandedSource} from './expanded-observations.mjs'
const day=86400000
export function classify(id,row,limits){
 if(!row?.raw||row.status!=='known')return row
 const r=row.raw
 let value
 switch(id){
   case 'BIZ.01':
     if(r.revoked||r.at_ms>=r.valid_until_ms)value='revoked'
     else if(r.allowed_operation==='read')value='read-only mandate'
     else value=r.approvals_obtained>=r.approvals_required?'scoped purchasing mandate':'dual approval outstanding'
     break
   case 'EL.02': {
     const elapsed=(r.reported_at_ms-r.delivered_at_ms)/day
     if(elapsed<0)return {...row,status:'conflicting'}
     if(elapsed<=limits.eligibility.quality_days)value='merchant quality period'
     else if(elapsed<=r.enterprise_days)value='extended enterprise warranty'
     else value=r.manufacturer_cover?'manufacturer only':'exception required'
     break
   }
   case 'FIN.19':
     value=r.amount_minor>r.free_principal_minor?'outside refundable amount':
       r.amount_minor>limits.refund.agent_principal_limit_minor?'supervisor release required':'agent within ceiling'
     break
   case 'PAY.11':
     if(r.unreleased_minor>=r.amount_minor)value='unreleased merchant proceeds'
     else if(r.reserve_minor>=r.amount_minor)value='funded merchant reserve'
     else value=r.protected?'protected purchase with merchant shortfall':'unprotected shortfall'
     break
   case 'FIN.11':
     if(r.confirmed_legs===r.total_legs)value='all sources settled'
     else if(r.confirmed_legs>0)value='some legs settled'
     else value=r.last_status
     break
   case 'MKT.05':
     if(!r.same_sku)value='different configuration'
     else if(r.archive_conflict)value='archived quote disputed'
     else value=r.elapsed_days<=limits.marketing.price_protection_days?'same SKU within window':'outside window'
     break
   default:{const extra=expandedObservation(id,r);return extra?{...row,value:extra}:row}
 }
 return {...row,value}
}
export const enterpriseSource={...expandedSource,
 'BIZ.01':{at_ms:1791100800000,valid_until_ms:1791187200000,revoked:false,allowed_operation:'return',approvals_obtained:1,approvals_required:1},
 'EL.02':{delivered_at_ms:1780905600000,reported_at_ms:1791100800000,enterprise_days:365,manufacturer_cover:false},
 'FIN.19':{amount_minor:10000,free_principal_minor:10000},
 'PAY.11':{amount_minor:10000,unreleased_minor:0,reserve_minor:1500,protected:true},
 'FIN.11':{confirmed_legs:1,total_legs:2,last_status:'processing'}
}


