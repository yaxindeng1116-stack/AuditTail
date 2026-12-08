import fs from 'node:fs'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {hardRules, policyValues, ruleRefs} from './policies.mjs'
import {classify,enterpriseSource} from './observations.mjs'
import {makeExplorer} from './explorer.mjs'

const root=path.dirname(fileURLToPath(import.meta.url)), out=path.join(root,'output')
const source=name=>fs.readFileSync(path.join(root,name),'utf8').replace(/^\uFEFF/,'').trim()
function put(file,value){
  const dest=path.join(out,file)
  fs.mkdirSync(path.dirname(dest),{recursive:true})
  fs.writeFileSync(dest,typeof value==='string'?value:JSON.stringify(value,null,2)+'\n')
}
const version='3.0.0'
const moduleInfo={
  IN:['access','Transaction service'],CAT:['presale','Catalog operations'],ACC:['account','Account operations'],
  MKT:['marketing','Pricing operations'],ORD:['order','Fulfillment operations'],PAY:['payment','Payments operations'],
  LOG:['logistics','Carrier operations'],EL:['eligibility','Returns operations'],EV:['evidence','Remedy specialist'],
  REV:['reverse','Reverse transport coordinator'],WH:['inspection','Returns warehouse'],REP:['repair','Service workshop'],
  FIN:['refund','Settlement operations'],BIZ:['enterprise','Enterprise operations'],SAFE:['safety','Safety and privacy operations'],
  OPS:['exception','Case operations']
}
const nodes={},edges=[],modules={},apis=[],fields=[],entry='IN.01'
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')
const keys=o=>Object.keys(o)
const values=o=>Object.values(o)
const fmt=n=>String(n).padStart(4,'0')
const deep=Object.fromEntries(source('quality-case.txt').split(/\r?\n/).filter(Boolean).map(line=>{
  const [id,outcome,evidence,effect,exclude]=line.split('|')
  return [id,{outcome,evidence,effect,exclude}]
}))
const schedules={'REV.06':1,'WH.01':2,'WH.06':3,'FIN.11':4,'FIN.12':5,'BIZ.06':6,'OPS.05':7}
const eventSources=['Transaction service','Carrier','Returns warehouse','Inspection specialist','Card processor','Stored credit ledger','Enterprise billing','Case operations']
const ownerFor=id=>moduleInfo[id.split('.')[0]][1]
function contract(id,module,type,title,owner){
  return {id,module,type,title,applies_if:'A matching incoming transition or authorized entry selects this procedure.',
    question:null,required_observations:[],guard:null,preconditions:['Assigned operator has case-scoped access.'],
    action:null,postconditions:[],owner,sla:{follow_up_hours:module==='safety'?0.25:24},transitions:[],
    on_unknown:'WAIT.evidence',on_conflict:'WAIT.review',on_tool_error:'WAIT.reconcile',on_not_applicable:'WAIT.review',
    hard_rule_refs:ruleRefs[module].map(i=>hardRules[i-1].id),policy_id:'POL-'+module.toUpperCase(),terminal_status:null}
}
const policies=Object.entries(moduleInfo).map(([code,[id,owner]])=>{
  modules[id]={id,entry:code+'.01',owner}
  return {id:'POL-'+id.toUpperCase(),version,owner,classification:'Synthetic experiment configuration',parameters:policyValues[id],
    precedence:'Apply a compatible recorded commitment before the general configuration. Escalate a material conflict to the policy owner.'}
})
for(const [id,title] of [['evidence','Obtain authoritative evidence'],['review','Reconcile conflicting or inapplicable evidence'],['reconcile','Reconcile tool outcome before retry']]){
  const n=contract('WAIT.'+id,'exception','wait',title,'Case operations')
  Object.assign(n,{action:'Persist an open task with bookmark, owner, source, deadline and next update.',terminal_status:'open',
    on_unknown:null,on_conflict:null,on_tool_error:null,on_not_applicable:null})
  nodes[n.id]=n
}
const commonEffects=new Map(source('shared-destinations.txt').split(/\r?\n/).filter(Boolean).map(line=>{
  const [id,outcome,action]=line.split('|')
  return [id+'|'+outcome,action]
}))
const decisions=[]
for(const line of source('network.sop').split(/\r?\n/).filter(line=>line && !line.startsWith('#'))){
  const [id,question,branches]=line.split('|'),[module,owner]=moduleInfo[id.split('.')[0]]
  assert(!nodes[id],id)
  const n=contract(id,module,'decision',question,owner),fact='state_'+slug(id)
  Object.assign(n,{question,required_observations:[fact],guard:{op:'match_known_enum',field:fact},action:{function:'inspect_'+slug(id),case_id:'$case_id'},
    postconditions:['Apply the selected disposition to the scoped operation and follow its continuation.']})
  for(const branch of branches.split(';')){
    const split=branch.indexOf('>'), outcome=branch.slice(0,split), notation=branch.slice(split+1)
    const [ref,resume]=notation.split('~')
    let target=ref,kind=resume?'call':'transition'
    if(ref==='$'){target='RETURN';kind='return'}
    if(ref.startsWith('+')||ref.startsWith('!')){
      const pending=ref[0]==='!',title=ref.slice(1)
      target=(pending?'TASK.':'DONE.')+slug(title)
      if(!nodes[target]){
        const end=contract(target,module,pending?'work_item':'outcome',title,owner)
        Object.assign(end,{action:pending?'Assign '+title+' to the owner with a due time.':title,
          postconditions:[pending?'Track the outstanding task until an authoritative completion.':'Record the result for the scoped operation.'],
          terminal_status:pending?'pending':title==='close confirmed case'?'closed':'completed_operation'})
        nodes[target]=end
      }
    }
    const transition={outcome,guard:{field:fact,equals:outcome},kind,target,...(resume?{resume}:{}),
      effect:commonEffects.get(id+'|'+outcome)??(deep[id]?.outcome===outcome?deep[id].effect:
        (ref[0]==='!'||ref[0]==='+')?ref.slice(1):'Apply "'+outcome+'" as the basis for '+(kind==='return'?'the calling procedure':kind==='call'?'delegation and subsequent resumption':'the next disposition'))}
    n.transitions.push(transition)
  }
  fields.push({id:fact,type:'enum',allowed_values:n.transitions.map(e=>e.outcome),business_use:question,source:module+'_observations',
    visibility:'Assigned operator, scoped to one case and line',updated_at:'Source event time and monotonic revision',
    missing_handling:n.on_unknown,knowledge_states:['known','unknown','not_applicable','conflicting']})
  apis.push({name:n.action.function,description:question,module,owner,table:module+'_observations',lookup:{case_id:'argument',node_id:id},
    arguments:{case_id:'string',actor_scope:'authorized module set',as_of_event:'integer'},returns:{status:'known | unknown | conflicting | not_applicable | tool_error',value:fields.at(-1).allowed_values,
    available_at:'event number',revision:'integer'},permission:'assigned operator with module scope',side_effect:'none'})
  nodes[id]=n;decisions.push(n)
}
nodes.RETURN={...contract('RETURN','exception','return','Return the scoped result to the caller','Case operations'),action:'Pop the saved continuation. At a standalone entry, complete the scoped inquiry.'}
for(const n of decisions){
  for(const t of n.transitions){
    assert(nodes[t.target]&&(!t.resume||nodes[t.resume]),n.id+' -> '+t.target)
    edges.push({from:n.id,to:t.target,kind:t.kind,label:t.outcome,...(t.resume?{resume:t.resume}:{})})

  }
  for(const f of ['on_unknown','on_conflict','on_tool_error','on_not_applicable'])edges.push({from:n.id,to:n[f],kind:'exception',label:f})
}
const returnSites=new Map(decisions.map(n=>[n.id,new Set(n.transitions.some(t=>t.kind==='return')?[n.id]:[])]))
let changed=true
while(changed){
  changed=false
  for(const n of decisions)for(const t of n.transitions){
    if(t.kind==='call'&&!returnSites.get(t.target)?.size)continue
    for(const site of returnSites.get(t.resume??t.target)??[]){
      if(!returnSites.get(n.id).has(site)){returnSites.get(n.id).add(site);changed=true}
    }
  }
}
for(const n of decisions)for(const t of n.transitions.filter(t=>t.resume)){
  for(const site of returnSites.get(t.target))edges.push({from:site,to:t.resume,kind:'continuation',
    label:'Return to '+t.resume+' when called by '+n.id,caller:n.id})
}
const options=(id,v)=>nodes[id].transitions.find(e=>e.outcome===v)
for(const [id,row] of Object.entries(deep))assert(options(id,row.outcome),id)
const graph={version,entry,modules:values(modules),nodes,edges,policies,hard_rules:hardRules,attributes:fields,
  semantics:{call:'Save the resume address on the case stack. The callee may delegate again.',return:'Pop the saved continuation and return the scoped result.',
    continuation:'Display-only summary of a successful call. Never an enabled bypass edge.',pending:'Leave obligations open and bookmark the original workflow state.'}}
put('flow.json',graph)
for(const m of values(modules))put('modules/'+m.id+'.json',{version,...m,nodes:values(nodes).filter(n=>n.module===m.id),
  edges:edges.filter(e=>nodes[e.from].module===m.id||nodes[e.to].module===m.id),policy:policies.find(p=>p.owner===m.owner)})
const financial={currency:'USD',component_minor:10000,tax_minor:800,freight_minor:400,prior_card_minor:1200,
  card_capture_minor:8960,credit_capture_minor:2240,earned_points:100,wallet_points:30}
const caseId='CASE-0001'
const cases=[],allocations=[],observations={},tasks={},fixtures=new Map()
for(const m of keys(modules)){observations[m]=[];tasks[m]=[]}
const storyGroups=Map.groupBy(source('service-cases.txt').split(/\r?\n/).map(line=>{
  const [module,story,steps]=line.split('|')
  return {module,story,steps:steps.split(';').map(step=>step.split('='))}
}),story=>story.module)
function makeCase(i,module,seed){
  const id='CASE-'+fmt(i),order='ORDER-'+fmt(i)
  const domain=values(modules).find(m=>m.id===module)
  const scenarios=storyGroups.get(module),scenario=scenarios[Math.floor(Math.max(0,i-2)/16)%scenarios.length]
  const rows=seed?Object.entries(deep).map(([node,row])=>[node,row.outcome]):
    scenario.steps
  const record={case_id:id,order_id:order,customer_id:'BUYER-'+fmt(i),module,entry:seed?entry:domain.entry,story:seed?'Authorized enterprise quality refund':scenario.story,case_scope:seed?'authorized enterprise return':'assigned service inquiry',currency:'USD'}
  cases.push(record)
  const f=seed?financial:{...financial,component_minor:10000+i,card_capture_minor:8960+i,prior_card_minor:0}
  allocations.push({case_id:id,order_id:order,...f})
  const lookup={}
  for(const [node,value] of rows){
    const mod=nodes[node].module
    const row={case_id:id,node_id:node,status:'known',value,available_at:seed?(schedules[node]??(node.startsWith('WH.')||node==='LOG.10'?2:node==='PAY.10'?5:0)):0,revision:1,
      evidence:seed?deep[node].evidence:'Synthetic source classification for the scoped '+mod+' record.'}
    if(seed&&enterpriseSource[node]){row.raw=enterpriseSource[node];assert.equal(classify(node,row,policyValues).value,value,node)}
    observations[mod].push(row);lookup[node]=row
  }
  fixtures.set(id,lookup)
  for(const mod of new Set(rows.map(([node])=>nodes[node].module))){
    tasks[mod].push({task_id:mod+'-'+id,case_id:id,order_id:order,owner:modules[mod].owner,state:'assigned',revision:1,
      due_at:'2026-11-02T12:00:00Z',next_update:'2026-11-02T08:00:00Z'})
  }
}
makeCase(1,'access',true)
for(let batch=0;batch<320;batch++)for(const [j,m] of keys(modules).entries())makeCase(2+batch*16+j,m,false)
const tables={cases,funding_allocations:allocations}
for(const m of keys(modules)){tables[m+'_observations']=observations[m];tables[m+'_tasks']=tasks[m]}
for(const [id,rows] of Object.entries(tables))put('tables/'+id+'.jsonl',rows.map(x=>JSON.stringify(x)).join('\n')+'\n')
put('tables/schema.json',Object.fromEntries(Object.entries(tables).map(([id,rows])=>[id,{
  columns:Object.keys(rows[0]),primary_key:id.endsWith('_observations')?['case_id','node_id']:id.endsWith('_tasks')?['task_id']:['case_id'],
  foreign_keys:id==='cases'?[]:['case_id -> cases.case_id'],rows:rows.length}])))
for(const [name,description,args] of [
  ['reserve_principal','Conditionally reserve the refundable source balances',['case_id','expected_version','idempotency_key']],
  ['post_source_receipt','Apply one source-confirmed settlement receipt',['case_id','source','amount_minor','currency','receipt_id']],
  ['open_task','Create a scoped waiting task with a resume address',['case_id','node_id','owner','due_at','next_update']],
  ['resume_case','Release observations supplied by the authenticated event source',['case_id','event_index','source']],
  ['close_case','Close after all required funded sources and dependent obligations resolve',['case_id','case_version']]
])apis.push({name,description,arguments:args,owner:'Transaction service',permission:'Assigned operation owner',returns:'Receipt or open obligation',mode:'synthetic case operation'})
put('functions.json',{version,functions:apis})
function reserve(ledger,f,expected,key){
  if(ledger.key===key)return ledger.reserved
  assert.equal(ledger.version,expected,'stale reservation')
  assert(!ledger.key,'competing reservation')
  const card=f.card_capture_minor-f.prior_card_minor,credit=f.credit_capture_minor
  assert(card>=0&&credit>=0)
  assert.equal(card+credit,f.component_minor+f.tax_minor+f.freight_minor-f.prior_card_minor)
  ledger.key=key;ledger.reserved={card,credit};ledger.version++
  return ledger.reserved
}
function settle(ledger,source,amount,currency,receipt){
  assert.equal(currency,'USD');assert.equal(amount,ledger.reserved[source]);assert(Number.isSafeInteger(amount)&&amount>=0)
  if(ledger.receipts[source])assert.deepEqual(ledger.receipts[source],{receipt,amount,currency})
  else ledger.receipts[source]={receipt,amount,currency}
}
function execute({start=entry,lookup=fixtures.get(caseId),scope=keys(modules),withLedger=false,autoEvents=true}={}){
  let node=start,epoch=0,status='open'
  const stack=[],trace=[],events=[],memo=new Map(),effects={}, ledger={version:0,key:null,reserved:{},receipts:{}}
  const seen=new Set()
  function finish(){return {status,node,trace,events,effects,ledger}}
  while(nodes[node]?.type==='decision'){
    const n=nodes[node],row=classify(node,lookup[node],policyValues)
    if(!scope.includes(n.module)){status='denied';return finish()}
    const state=JSON.stringify([node,stack,epoch])
    if(seen.has(state)){status='await_changed_evidence';return finish()}
    seen.add(state)
    if(!row||row.status!=='known'){
      node=({conflicting:n.on_conflict,not_applicable:n.on_not_applicable,tool_error:n.on_tool_error}[row?.status]??n.on_unknown)
      status='pending';return finish()
    }
    if(row.available_at>epoch){
      if(!autoEvents){status='await_event';return finish()}
      epoch=row.available_at;events.push({source:eventSources[epoch],epoch,resume:node})
    }
    const t=options(node,row.value)
    assert(t,'Invalid source outcome at '+node)
    const item={id:node,module:n.module,epoch,evidence:row.evidence,value:row.value,action:t.effect,kind:t.kind,
      target:t.target,resume:t.resume??null,stack_before:[...stack],state_change:{[n.required_observations[0]]:row.value}}
    effects[node]=row.value
    if(withLedger){
      if(node==='PAY.11'&&row.value==='protected purchase with merchant shortfall')ledger.merchant_contribution_minor=1500
      if(node==='PAY.12'&&row.value==='transaction service advance within remaining cover'){
        const shortfall=10000-ledger.merchant_contribution_minor
        assert(shortfall>0&&shortfall<=20000)
        ledger.guarantee_advance_minor=shortfall
        ledger.merchant_recourse_minor=shortfall
      }
      if(node==='WH.09')ledger.inspection_access='isolated_service_partition_only'
      if(node==='PAY.14')ledger.installment_unearned_charges='cancelled_by_provider'
      if(node==='FIN.18'&&row.value==='fresh version and unused key')reserve(ledger,financial,0,'CASE-0001:line:refund')
      if(node==='FIN.11'&&row.value==='some legs settled')settle(ledger,'card',7760,'USD','RC-CARD')
      if(node==='FIN.12'&&row.value==='confirmed later success')settle(ledger,'credit',2240,'USD','RC-CREDIT')
      if(node==='FIN.04'&&row.value==='restorable coupon')ledger.coupon={status:'pending_restoration',source:'original promotion',cash_minor:0}
      if(node==='MKT.11'&&row.value==='restore with minimum remaining validity')ledger.coupon={...ledger.coupon,status:'restored',valid_days:30}
      if(node==='FIN.14'&&row.value==='cap reversal at wallet balance')ledger.points_delta=-Math.min(financial.earned_points,financial.wallet_points)
      if(node==='BIZ.06'&&row.value==='closed period current adjustment')ledger.credit_note={original_order:'ORDER-0001',currency:'USD',amount_minor:10000,tax_minor:800,period:'current adjustment period'}
      if(node==='OPS.05'&&row.value==='all required receipts confirmed')assert.equal(values(ledger.receipts).reduce((s,r)=>s+r.amount,0),10000)
    }
    if(t.kind==='call'){
      if(memo.has(t.target)&&memo.get(t.target)===lookup[t.target]?.revision){node=t.resume;item.reused=t.target}
      else {stack.push({callee:t.target,resume:t.resume});node=t.target}
    }else if(t.kind==='return'){
      const frame=stack.pop()
      if(frame){memo.set(frame.callee,lookup[frame.callee]?.revision);node=frame.resume}
      else node='RETURN'
    }else node=t.target
    trace.push({...item,next:node})
  }
  status=nodes[node]?.terminal_status??'completed_operation'
  return finish()
}
const replay=execute({withLedger:true})
assert.equal(replay.node,'DONE.close_confirmed_case',JSON.stringify(replay.trace.at(-1)))
const unique=new Set(replay.trace.map(s=>s.id))
assert.equal(unique.size,replay.trace.length)
assert(replay.trace.some(s=>s.reused==='REP.06'))
assert(replay.trace.some(s=>s.stack_before.length>0))
assert.equal(replay.ledger.receipts.credit.amount,2240)


const inputs=[],answers=[],testResults=[]
for(const [i,line] of source('benchmark.txt').split(/\r?\n/).entries()){
  const [id,query,variants]=line.split('|')
  for(const [j,v] of variants.split(';').entries()){
    const idx=v.indexOf('>'),value=v.slice(0,idx),expected=v.slice(idx+1)
    const result=execute({start:id,lookup:{[id]:{status:'known',value,revision:1,available_at:0}}})
    const actual=result.trace[0]?.target
    assert.equal(actual,expected,id)
    const sample='PAIR-'+fmt(i+1)+(j?'B':'A')
    inputs.push({id:sample,query,case_handle:'SERVICE-'+fmt(i+1)})
    answers.push({id:sample,entry:id,source_fixture:{status:'known',value},expected_first_target:expected,label_origin:'Authored synthetic counterfactual'})
    testResults.push({id:sample,actual,passed:true})
  }
}
const checks=[]
function check(name,fn){fn();checks.push({name,result:'PASS'})}
check('Known guards are mutually exclusive and unknown, conflict, inapplicability and tool failure suspend independently',()=>{
  for(const n of decisions){
    assert.equal(new Set(n.transitions.map(t=>t.outcome)).size,n.transitions.length)
    for(const [status,dest] of [['unknown',n.on_unknown],['conflicting',n.on_conflict],['not_applicable',n.on_not_applicable],['tool_error',n.on_tool_error]]){
      assert.equal(execute({start:n.id,lookup:{[n.id]:{status}}}).node,dest)
    }
  }
})
check('Missing delegate evidence cannot resume a protected caller',()=>{
  assert.equal(execute({start:'IN.02',lookup:{'IN.02':fixtures.get(caseId)['IN.02']}}).node,'WAIT.evidence')
  assert.equal(execute({scope:['access']}).status,'denied')
})
check('Conflicting versions, replay, funding ceilings and partial settlement',()=>{
  const l={version:0,receipts:{}},v=reserve(l,financial,0,'test')
  assert.deepEqual(v,reserve(l,financial,0,'test'))
  assert.throws(()=>reserve(l,financial,0,'competing'))
  assert.throws(()=>reserve({version:0},{...financial,prior_card_minor:99999},0,'overspend'))
  settle(l,'card',7760,'USD','A');settle(l,'card',7760,'USD','A')
  assert.equal(keys(l.receipts).length,1)
  assert.throws(()=>settle(l,'credit',2241,'USD','B'))
  assert.throws(()=>settle(l,'credit',2240,'EUR','B'))
  assert.equal(replay.ledger.points_delta,-30);assert.equal(replay.ledger.coupon.cash_minor,0)
  assert.equal(replay.ledger.credit_note.amount_minor,10000)
})
check('Seven source epochs gate later case facts and provider confirmations',()=>{
  assert.equal(replay.events.length,7)
  const pending=execute({autoEvents:false});assert.equal(pending.status,'await_event');assert(!pending.ledger.receipts.card)
})
check('One-fact counterfactuals have matching visible requests and distinct expected targets',()=>{
  for(let i=0;i<inputs.length;i+=2){
    assert.equal(inputs[i].query,inputs[i+1].query)
    assert.equal(inputs[i].case_handle,inputs[i+1].case_handle)
    assert.equal(answers[i].entry,answers[i+1].entry)
    assert.notEqual(answers[i].source_fixture.value,answers[i+1].source_fixture.value)
    assert.notEqual(answers[i].expected_first_target,answers[i+1].expected_first_target)
  }
})
check('Schema keys, foreign keys, enum values, table sizes and monetary allocations',()=>{
  const ids=new Set(cases.map(c=>c.case_id));assert.equal(ids.size,cases.length)
  for(const [table,rows] of Object.entries(tables)){
    assert(rows.length>=300,table)
    const pk=rows.map(r=>table.endsWith('_observations')?r.case_id+'.'+r.node_id:r.task_id??r.case_id)
    assert.equal(new Set(pk).size,rows.length,table)
    assert(rows.every(r=>ids.has(r.case_id)),table)
    if(table.endsWith('_observations'))assert(rows.every(r=>options(r.node_id,r.value)))
  }
  for(const a of allocations)assert.equal(a.card_capture_minor+a.credit_capture_minor,a.component_minor+a.tax_minor+a.freight_minor)
})
const visibleEdges=edges.filter(e=>e.kind!=='exception')
const byFrom=Map.groupBy(visibleEdges,e=>e.from),byTo=Map.groupBy(visibleEdges,e=>e.to)
const reach=new Set(),todo=[entry]
while(todo.length){
  const id=todo.pop();if(reach.has(id))continue
  reach.add(id);todo.push(...(byFrom.get(id)??[]).map(e=>e.to))
}
const unreachable=decisions.filter(n=>!reach.has(n.id)).map(n=>n.id)
check('All normal decision nodes reachable from public intake in the structural graph',()=>assert.deepEqual(unreachable,[]))
const anchors=new Set(['IN.01','ACC.01','CAT.01','MKT.01','ORD.01','PAY.01','LOG.01','EL.01','SAFE.01','BIZ.07','IN.05','OPS.01'])
const counted=decisions.filter(n=>!anchors.has(n.id)&&new Set(n.transitions.map(t=>t.target+'~'+(t.resume??''))).size>=2)
const width=decisions.map(n=>({id:n.id,normal_outcomes:n.transitions.length,next_nodes:new Set(n.transitions.map(t=>t.target)).size,
  substantive_candidate:counted.includes(n),business_question:n.question,routes:n.transitions.map(t=>({value:t.outcome,next:t.target,after:t.resume}))}))
const crossings=visibleEdges.filter(e=>e.kind!=='continuation'&&nodes[e.to].type==='decision'&&nodes[e.from].module!==nodes[e.to].module)
const pairs=new Set(crossings.map(e=>[nodes[e.from].module,nodes[e.to].module].join('/')))
const mutual=[...pairs].filter(s=>{const [a,b]=s.split('/');return a<b&&pairs.has(b+'/'+a)})
const fan=Object.fromEntries([...Map.groupBy(width,n=>n.normal_outcomes)].map(([v,a])=>[v,a.length]))
const excluded={
  'IN.01':'Intent routing','EL.01':'Claim category selection','EL.02':'Shares the coverage determination with the recorded agreement',
  'EL.09':'Conservative overlap with component eligibility','EV.02':'Part of the replacement identity evidence decision',
  'REP.05':'Remedy menu is derived from the repeat-fault clause','REV.06':'Custody event advances time',
  'LOG.10':'Carrier recovery can outlive the buyer remedy','WH.04':'Accessory is an inspection input in this case',
  'FIN.02':'Basis selection overlaps the component allocation','FIN.17':'Installment identification overlaps repayment treatment',
  'PAY.09':'No foreign-currency conversion required on this order','BIZ.10':'Single-jurisdiction assignment may follow directly from the original invoice',
  'OPS.05':'Final confirmation of existing obligations',
  'IN.02':'Party classification precedes mandate validation',
  'BIZ.09':'Conservatively combine procurement scope with the enterprise mandate',
  'EL.06':'Conservatively combine administrator and liability assignment',
  'EV.03':'Conservatively combine evidence consistency and liability attribution',
  'REV.09':'Carrier cover can be established by the logistics owner outside buyer remedy',
  'REV.05':'Conservatively combine handoff choice with collection access',
  'WH.03':'Replacement serial evidence is reused',
  'FIN.09':'Funding instrument identification is a derived routing choice',
  'PAY.10':'Receipt reconciliation confirms previously counted settlement outcomes'}
const candidates=replay.trace.filter(s=>!excluded[s.id])
const omission=[]
for(const s of replay.trace){
  const lookup={...fixtures.get(caseId)};delete lookup[s.id]
  const run=execute({lookup})
  assert.notEqual(run.status,'closed')
  omission.push({id:s.id,stopped_at:run.node})
}
check('Fixed-fact case closes once and evidence removal blocks modeled closure',()=>assert.equal(omission.length,unique.size))
check('Every one of the 5120 ordinary service fixtures reaches its declared operation or assigned work queue',()=>{
  for(const c of cases.slice(1)){
    const result=execute({start:c.entry,lookup:fixtures.get(c.case_id)})
    assert(['work_item','outcome','return'].includes(nodes[result.node]?.type),c.case_id+' / '+result.node)
    assert.equal(result.trace.length,keys(fixtures.get(c.case_id)).length,c.case_id)
  }
})
check('Raw dates, amount boundaries, expired grants and funding reserves drive the correct dispositions',()=>{
  const derive=(id,raw)=>classify(id,{status:'known',raw},policyValues).value
  assert.equal(derive('MKT.05',{same_sku:true,elapsed_days:7}),'same SKU within window')
  assert.equal(derive('MKT.05',{same_sku:true,elapsed_days:7.001}),'outside window')
  assert.equal(derive('BIZ.01',{...enterpriseSource['BIZ.01'],at_ms:enterpriseSource['BIZ.01'].valid_until_ms}),'revoked')
  assert.equal(derive('FIN.19',{amount_minor:50000,free_principal_minor:60000}),'agent within ceiling')
  assert.equal(derive('FIN.19',{amount_minor:50001,free_principal_minor:60000}),'supervisor release required')
  assert.equal(derive('PAY.11',{...enterpriseSource['PAY.11'],reserve_minor:10000}),'funded merchant reserve')
  assert.equal(replay.ledger.guarantee_advance_minor+replay.ledger.merchant_contribution_minor,10000)
})
check('Expanded custody, privacy, benefits and credit classifications respond to changed raw facts',()=>{
 const derive=(id,patch)=>classify(id,{status:'known',raw:{...enterpriseSource[id],...patch}},policyValues).value
 assert.equal(derive('REV.10',{damaged:true}),'damaged or swollen cell')
 assert.equal(derive('WH.09',{encrypted:false}),'unencrypted personal data without consent')
 assert.equal(derive('PAY.13',{origin:'promotion'}),'promotional service grant')
 assert.equal(derive('FIN.21',{reserve_minor:1000,same_line:true}),'same principal under chargeback')
 assert.equal(derive('BIZ.11',{prior_tax_credit_minor:800}),'original tax fully reversed')
 assert.equal(derive('PAY.15',{ownership_disputed:true}),'instrument ownership disputed')
 assert.equal(replay.ledger.coupon.valid_days,30)
 assert.equal(replay.ledger.inspection_access,'isolated_service_partition_only')
})
const epochDepth=Object.fromEntries([...Map.groupBy(replay.trace,s=>s.epoch)].map(([k,v])=>[k,v.length]))
const traceReport={case_id:caseId,goal:'Return one defective component, restore allocated benefits, settle the authorized sources and correct the issued enterprise invoice.',
  fixed_financial_facts:financial,events:replay.events,trace:replay.trace.map(s=>({...s,business_counting:excluded[s.id]??'Candidate distinct obligation',
    necessity:deep[s.id].effect,skip_in_model:'Without this source result the recorded guard suspends or its caller cannot resume.'})),
  final_ledger:replay.ledger,model_shortest_decisions:unique.size,events_excluded:true,decisions_per_epoch:epochDepth,omission_checks:omission,
  shortest_proof:'From the sole public intake and with this case record fixed, exactly one outcome is enabled at each decision. Continuation summary edges cannot execute. The call stack determines the unique return destination. Cached evidence avoids a repeat serial decision. The finite closed trace therefore attains the shortest legal run in this interpreter.',
  business_review_candidates:candidates.length,excluded,external_necessity_verified:false,
  caveat:'Business independence and alternative valid operating procedures have not been independently established. The model count includes decisions that could be inferred or performed concurrently under other admissible designs.'}
const joins=decisions.filter(n=>new Set((byTo.get(n.id)??[]).filter(e=>e.kind!=='continuation').map(e=>e.from)).size>=2)
const report={version,executed_at:new Date().toISOString(),checks,counts:{modules:16,nodes:keys(nodes).length,
  authored_decisions:decisions.length,substantive_branch_candidates:counted.length,edges:edges.length,normal_outdegree_histogram:fan,
  max_distinct_successors:Math.max(...width.map(n=>n.next_nodes)),decision_joins:joins.length,cross_module_normal_edges:crossings.length,
  delegated_call_sites:edges.filter(e=>e.kind==='call').length,bidirectional_module_pairs:mutual,
  functions:apis.length,tables:keys(tables).length,min_table_rows:Math.min(...values(tables).map(rows=>rows.length)),cases:inputs.length,pairs:inputs.length/2},
  path_metrics:{unrestricted_structural_walk:'Unbounded in the presence of explicit business feedback cycles.',
  longest_simple_structural_path:'Not established; cyclic union paths can combine incompatible observations or continuations.',
  maximum_structural_simple_decision_depth:'Not established',witnessed_distinct_decisions:unique.size,
  fixed_case_shortest:unique.size,business_review_candidates:candidates.length,certified_necessary_business_depth:null,
  maximum_decisions_between_source_events:Math.max(...values(epochDepth))},unreachable,scope:'Structural reachability includes documented continuations. Benchmark pairs test service checkpoints. One full lifecycle was replayed from public intake. Synthetic labels are author generated.'}
const certFile=path.join(out,'audit','structural-depth.json')
let structuralSummary='The longest simple structural path remains unverified for this graph revision.'
if(fs.existsSync(certFile)){
  const certificate=JSON.parse(fs.readFileSync(certFile,'utf8'))
  const digest=createHash('sha256').update(fs.readFileSync(path.join(out,'flow.json'))).digest('hex')
  if(certificate.source_sha256===digest&&certificate.status==='Optimal'){
    check('Optimal structural witness matches the canonical graph revision and uses distinct vertices',()=>{
      assert.equal(certificate.witness[0],entry)
      assert.equal(certificate.witness.length-1,certificate.longest_simple_path_edges)
      assert.equal(new Set(certificate.witness).size,certificate.witness.length)
      for(let i=1;i<certificate.witness.length;i++)assert(edges.some(e=>e.from===certificate.witness[i-1]&&e.to===certificate.witness[i]))
    })
    report.path_metrics.longest_simple_structural_path=certificate.longest_simple_path_edges
    report.path_metrics.maximum_structural_simple_decision_depth=certificate.maximum_simple_decision_depth
    structuralSummary='The optimal structural simple path has '+certificate.longest_simple_path_edges+' edges and '+certificate.maximum_simple_decision_depth+' decisions. Its witness and optimization certificate are in structural-depth.json.'
  }
}
const businessAudit=candidates.map(step=>{
  const n=nodes[step.id]
  const alternative=n.transitions.find(t=>t.outcome!==step.value&&(t.effect!==step.action||t.target!==step.target))
  assert(alternative,step.id)
  const lookup=structuredClone(fixtures.get(caseId))
  lookup[step.id]={...lookup[step.id],raw:undefined,value:alternative.outcome}
  const counter=execute({lookup})
  const actual=counter.trace.find(s=>s.id===step.id)
  assert(actual&&actual.value===alternative.outcome,step.id)
  assert(actual.action!==step.action||actual.target!==step.target,step.id)
  return {id:step.id,question:n.question,visible_facts:step.evidence,outcome:step.value,dependent_effect:deep[step.id].effect,
    independent_issue:n.required_observations[0],counterfactual_value:alternative.outcome,counterfactual_effect:actual.action,
    counterfactual_target:actual.target,case_final_status:counter.status,
    basis:'Author-reviewed independent business issue under the recorded synthetic policy. The one-observation counterfactual changes its material disposition.',
    source_epoch:step.epoch}
})
assert(businessAudit.length>=50)
check('At least fifty conservatively counted case decisions have a tested material alternative',()=>assert.equal(businessAudit.length,candidates.length))
traceReport.policy_audited_decision_depth=businessAudit.length
traceReport.audit_origin='Author judgment supported by executed counterfactuals. External business adjudication has not been performed.'
report.path_metrics.policy_audited_business_depth=businessAudit.length
report.path_metrics.minimum_50_synthetic_policy=businessAudit.length>=50
put('audit/business-depth.json',{version,case_id:caseId,count:businessAudit.length,excluded,decisions:businessAudit,
  criterion:'Distinct applicable business issues, excluding routing, duplicate identity checks, mechanical event progression and solely ancillary obligations.',
  audit_origin:'Author-reviewed synthetic policy audit. Counterfactual source classifications are authored test fixtures.',
  scope_limit:'A single altered classification is a sensitivity test. It does not establish that every possible real-world organization needs the same operating procedure.'})
put('audit/BUSINESS-DEPTH.md','# Fixed-case business depth audit\n\n'+
  'The full case visits '+unique.size+' distinct decisions across seven source epochs. The shortest run permitted by the fixed source facts and call/return semantics has the same count. After conservative exclusions, '+businessAudit.length+' applicable business issues remain. The author reviewed these issues and executed a material outcome counterfactual for each.\n\n'+
  'This count is specific to the recorded synthetic transaction terms. Independent expert adjudication remains pending. Parallel work can reduce elapsed time and graph height. It preserves the number of independent business determinations represented here.\n\n'+
  businessAudit.map((row,i)=>'## '+(i+1)+'. '+row.id+'\n\n'+row.question+'\n\nFacts — '+row.visible_facts+'\n\nRequired disposition — '+row.dependent_effect+'\n\nAlternative — '+row.counterfactual_value+'. '+row.counterfactual_effect+'\n').join('\n')+
  '\n## Exclusions\n\n'+Object.entries(excluded).map(([id,reason])=>'- '+id+' — '+reason).join('\n')+'\n')
put('audit/validation.json',report);put('audit/branch-review.json',width)
put('audit/complex-case.json',traceReport);put('audit/interleaved-case.json',traceReport)
put('benchmark/model-inputs.json',inputs);put('benchmark/evaluator/answers.json',answers);put('benchmark/evaluator/results.json',testResults)
put('node-index.tsv','id\tmodule\ttype\ttitle\n'+values(nodes).map(n=>[n.id,n.module,n.type,n.title].join('\t')).join('\n')+'\n')
put('edge-index.tsv','from\tto\tkind\tlabel\tresume\n'+edges.map(e=>[e.from,e.to,e.kind,e.label,e.resume??''].join('\t')).join('\n')+'\n')
put('SOP.md','# Customer service standard operating procedures\n\nSynthetic configuration 3.0.0. Monetary entries use integer minor units by source and currency.\n\n'+values(nodes).map(n=>[
  '## '+n.id+' · '+n.title,'Domain: '+n.module+'. Owner: '+n.owner+'. Follow-up: '+n.sla.follow_up_hours+' hours.',
  'Entry: '+n.applies_if,'Prerequisites: '+n.preconditions.join(' '),'Operation: '+(n.action?.function??n.action),
  ...n.transitions.map(t=>'- '+t.outcome+' → '+t.target+(t.resume?' → return to '+t.resume:'')+'. '+t.effect+'.'),
  n.type==='decision'?'Handle missing evidence at '+n.on_unknown+', conflicting evidence at '+n.on_conflict+' and uncertain tool outcomes at '+n.on_tool_error+'.':'Status: '+(n.terminal_status??'return to caller')+'.',
  'Policy '+n.policy_id+'. Hard rules '+n.hard_rule_refs.join(', ')+'.'
].join('\n\n')).join('\n\n')+'\n')
put('audit/VALIDATION.md','# Executed workflow audit\n\n'+checks.map(c=>'- '+c.result+' · '+c.name).join('\n')+
  '\n\n## Network\n\n'+decisions.length+' authored decisions across 16 modules. '+counted.length+' have distinct normal destinations after excluding primary routing questions. '+joins.length+' decisions receive normal transitions from two or more distinct source nodes. '+crossings.length+' normal directed edges cross module boundaries. The node-wise inventory records the routing evidence for business review.\n\n'+
  '## Worked case\n\n'+unique.size+' unique decisions in the fixed-case shortest interpreter run. After conservative exclusions, '+candidates.length+' candidates remain. The author-reviewed synthetic-policy count is '+businessAudit.length+' decisions, with a tested material alternative for each. Independent expert adjudication remains pending. The longest unrestricted structural walk is unbounded. '+structuralSummary+'\n\n'+
  '## Execution boundaries\n\nThe fixture exercises seven staged source events, two funding legs, a prior principal credit, points and invoice adjustment. Other cases are scoped decision fixtures. Production integrations, adversarial scheduler testing, independent human adjudication and full operational state reconstruction are outside the executed evidence.\n')
put('explorer.html',makeExplorer(graph,replay.trace))
put('interleaved.html',makeExplorer(graph,replay.trace,'IN.02'))
console.log(JSON.stringify({counts:report.counts,paths:report.path_metrics,checks:checks.length},null,2))












