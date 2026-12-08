export function makeExplorer(graph,trace,initial='EV.01'){
 const payload=JSON.stringify({nodes:graph.nodes,edges:graph.edges,modules:graph.modules,trace,initial}).replaceAll('<','\\u003c')
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ServiceFlow · SOP explorer</title>'+shell+'<script type="application/json" id="network">'+payload+'</script><script>('+client.toString()+')()</script></html>'
}
const shell=`<style>
*{box-sizing:border-box}body{margin:0;color:#193d37;background:#fafbf8;font-family:Inter,Arial,sans-serif}header{padding:18px 26px;background:#153e37;color:white;display:flex;gap:24px;align-items:center}h1{font-size:21px;letter-spacing:-.5px;margin:0}header span{color:#c0d4c9;font-size:13px}nav{background:#fff;border-bottom:1px solid #d9e2dc;padding:12px 20px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}label{font-size:12px;font-weight:600;color:#476359;display:flex;align-items:center;gap:6px}select,button,input{font:inherit;color:#173e35}select,button{background:white;border:1px solid #b8c8bf;border-radius:7px;padding:6px 8px}button{cursor:pointer}button:hover{background:#e5efe8}main{display:grid;grid-template-columns:minmax(0,1fr) 290px;height:calc(100dvh - 140px);min-height:440px}#viewport{overflow:auto;position:relative;background:#fafbf8}aside{overflow:auto;background:white;padding:22px;border-left:1px solid #d9e2dc}aside h2{font-size:18px;line-height:1.35;margin:6px 0 15px}aside p,aside li{font-size:13px;line-height:1.5}aside ul{padding-left:18px}aside li{margin:6px 0}.meta{color:#527367;font-size:11px;letter-spacing:.06em}svg{display:block}g.node{cursor:pointer}.card{height:100%;border-radius:18px;background:#f1f5ef;border:1px solid #bacfc1;padding:8px 10px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;font:13px/1.25 Inter,Arial,sans-serif;color:#1c3b32;overflow-wrap:anywhere}.card small{font-size:9px;color:#567764;letter-spacing:.05em;margin-bottom:4px}.outcome{background:#fff9eb;border-color:#dbccac}.work_item,.wait{background:#fff3ed;border-color:#dbb7a7}.active{outline:2px solid #217457;outline-offset:-2px}.node:focus .card{outline:3px solid #2f826d}.node:hover .card{border-color:#31765c}.sub{color:#526f62}.edgekey{display:flex;gap:10px;align-items:center;font-size:11px;margin:9px 0}.line{width:26px;border-top:2px solid #6b9881}.line.call{border-color:#087f81}.line.resume{border-top:2px dashed #b47d30}@media(max-width:800px){main{display:block;height:auto}#viewport{height:65vh}aside{border-top:1px solid #d9e2dc}header{padding:12px}nav{padding:8px;gap:8px}}
</style><header><h1>ServiceFlow</h1><span>Customer service SOP explorer</span></header><nav>
<label>View <select id="mode"><option value="local">Branch network</option><option value="all">Full SOP</option><option value="trace">Executed return case</option></select></label>
<label>Module <select id="module"></select></label><label>Levels <select id="depth"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label>
<label><input id="exceptions" type="checkbox"> Exceptions</label><button id="less" aria-label="Zoom out">−</button><button id="more" aria-label="Zoom in">+</button><button id="fit">Fit width</button><button id="back">Back</button>
</nav><main><section id="viewport"><svg id="diagram" aria-label="Top-down directed service workflow"></svg></section><aside id="info" aria-live="polite"></aside></main>`
function client(){
 const data=JSON.parse(document.querySelector('#network').textContent), $=s=>document.getElementById(s)
 const svg=$('diagram'),ns='http://www.w3.org/2000/svg'
 const address=new URLSearchParams(location.hash.slice(1)),requested=address.get('node');
 let root=data.nodes[requested]?requested:data.initial,picked=root,zoom=1,canvasW=1000,canvasH=800,history=[],lastEdges=[]
 const moduleById=Object.fromEntries(data.modules.map(m=>[m.id,m]))
 for(const m of data.modules){const o=new Option(m.id[0].toUpperCase()+m.id.slice(1),m.id);$('module').add(o)}
 $('module').value=data.nodes[root].module
 function el(tag,attributes,parent=svg){
   const n=document.createElementNS(ns,tag)
   for(const [k,v] of Object.entries(attributes))n.setAttribute(k,v)
   parent.appendChild(n);return n
 }
 function add(parent,tag,text,cls){
   const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=text;parent.appendChild(n);return n
 }
 function focus(id,remember=true){
   if(remember)history.push(root)
   root=id;picked=id;$('module').value=data.nodes[id].module;$('mode').value='local';draw(true)
 }
 function inspect(id){
   picked=id;const node=data.nodes[id],box=$('info');box.replaceChildren()
   add(box,'div',node.module.toUpperCase()+' / '+node.type.toUpperCase(),'meta')
   add(box,'h2',node.title);add(box,'p',id+' · '+node.owner,'sub')
   if(node.type==='decision'){
     const b=add(box,'button','Explore from this node');b.onclick=()=>focus(id)
     const ul=add(box,'ul','')
     for(const edge of node.transitions){
       const li=add(ul,'li',''),dest=add(li,'button',edge.outcome)
       dest.onclick=()=>focus(edge.target)
       add(li,'div',edge.target+(edge.resume?' · returns to '+edge.resume:''),'sub')
     }
   }else add(box,'p',node.action)
   const example=data.trace.find(t=>t.id===id)
   if(example){add(box,'h3','Executed case');add(box,'p',example.evidence);add(box,'p',example.action)}
   for(const [kind,name] of [['','Transition'],['call','Delegated call'],['resume','Saved continuation']]){
     const d=add(box,'div','','edgekey');add(d,'span','','line '+kind);add(d,'span',name)
   }
   for(const g of svg.querySelectorAll('g.node'))g.querySelector('.card').classList.toggle('active',g.dataset.id===id)
   for(const [path,edge] of lastEdges)path.style.opacity=edge.from===id||edge.to===id?'1':$('mode').value==='all'?'.31':'.73'
 }
 function dimensions(){svg.setAttribute('width',canvasW*zoom);svg.setAttribute('height',canvasH*zoom);svg.setAttribute('viewBox','0 0 '+canvasW+' '+canvasH)}
 function draw(reset){
   const mode=$('mode').value, full=mode==='all',trace=mode==='trace',start=trace?data.trace[0].id:full?'IN.01':root
   let source=data.edges.filter(e=>$('exceptions').checked||e.kind!=='exception')
   if(trace)source=data.trace.map(t=>({from:t.id,to:t.next,kind:t.reused?'continuation':t.kind,label:t.value}))
   const outgoing=new Map()
   for(const edge of source){if(!outgoing.has(edge.from))outgoing.set(edge.from,[]);outgoing.get(edge.from).push(edge)}
   const rank=new Map([[start,0]]),queue=[start]
   for(let q=0;q<queue.length;q++){
     const id=queue[q],level=rank.get(id)
     if(!full&&!trace&&level>=Number($('depth').value))continue
     for(const edge of outgoing.get(id)||[])if(!rank.has(edge.to)){rank.set(edge.to,level+1);queue.push(edge.to)}
   }
   const drawn=source.filter(e=>rank.has(e.from)&&rank.has(e.to)),levels=[]
   for(const [id,r] of rank)(levels[r]??=[]).push(id)
   const size=new Map(queue.map(id=>{
     const n=data.nodes[id],len=n.title.length
     return [id,{w:n.type==='decision'?192:164,h:Math.max(64,36+Math.ceil(len/19)*17)}]
   }))
   const coord=new Map()
   const parents=new Map(),children=new Map()
   for(const e of drawn){
     if(rank.get(e.to)!==rank.get(e.from)+1)continue
     if(!parents.has(e.to))parents.set(e.to,new Set())
     if(!children.has(e.from))children.set(e.from,new Set())
     parents.get(e.to).add(e.from);children.get(e.from).add(e.to)
   }
   const order=new Map()
   function record(row){row.forEach((id,i)=>order.set(id,(i+.5)/row.length))}
   function align(row,neighbors){
     const center=id=>{
       const around=[...(neighbors.get(id)||[])]
       return around.length?around.reduce((sum,n)=>sum+order.get(n),0)/around.length:order.get(id)
     }
     row.sort((a,b)=>center(a)-center(b));record(row)
   }
   levels.forEach(record)
   for(let sweep=0;sweep<3;sweep++){
     for(let i=1;i<levels.length;i++)align(levels[i],parents)
     for(let i=levels.length-2;i>0;i--)align(levels[i],children)
   }
   const widths=levels.map(row=>row.reduce((s,id)=>s+size.get(id).w+42,0))
   canvasW=Math.max(trace?690:640,...widths.map(w=>w+90))
   let y=36
   levels.forEach((row,r)=>{
     let x=(canvasW-widths[r])/2+21
     row.forEach((id,i)=>{
       const {w,h}=size.get(id)
       const stagger=row.length<3?0:Math.abs(i-(row.length-1)/2)*Math.min(9,38/row.length)
       coord.set(id,{x:x+w/2+(trace?Math.sin(r*.8)*76:0),y:y+stagger,w,h})
       x+=w+42
     })
     y+=Math.max(...row.map(id=>size.get(id).h))+85
   })
   canvasH=y;svg.replaceChildren();lastEdges=[]
   const defs=el('defs',{})
   for(const [name,color] of [['normal','#709781'],['call','#087f81'],['continuation','#b47d30'],['exception','#a46665']]){
     const marker=el('marker',{id:'tip-'+name,viewBox:'0 0 10 8',refX:9,refY:4,markerWidth:6,markerHeight:6,orient:'auto'},defs)
     el('path',{d:'M0 0 Q5 3 10 4 Q5 5 0 8 Z',fill:color},marker)
   }
   const grouped=new Map()
   for(const e of drawn){
     const k=[e.from,e.to,e.kind].join('|')
     if(!grouped.has(k))grouped.set(k,{...e,labels:[]});grouped.get(k).labels.push(e.label)
   }
   for(const e of grouped.values()){
     const a=coord.get(e.from),b=coord.get(e.to),delta=b.y-a.y-a.h,forward=delta>0
     const k=['call','continuation','exception'].includes(e.kind)?e.kind:'normal'
     const stroke={normal:'#709781',call:'#087f81',continuation:'#b47d30',exception:'#a46665'}[k]
     const s=a.y+a.h,t=b.y,direction=b.x>=a.x?1:-1
     const route=forward?'M '+a.x+' '+s+' C '+a.x+' '+(s+delta*.58)+','+b.x+' '+(t-delta*.48)+','+b.x+' '+t:
       'M '+(a.x+direction*a.w/2)+' '+(a.y+a.h/2)+' C '+(a.x+direction*(a.w/2+80))+' '+(a.y+a.h+52)+','+(b.x+direction*(b.w/2+78))+' '+(b.y-46)+','+(b.x+direction*b.w/2)+' '+(b.y+b.h/2)
     const p=el('path',{d:route,stroke,fill:'none','stroke-width':k==='call'?2.3:1.65,'stroke-dasharray':k==='continuation'?'6 4':k==='exception'?'2 4':'none','marker-end':'url(#tip-'+k+')'})
     el('title',{},p).textContent=e.labels.join(' / ');lastEdges.push([p,e])
   }
   if(!full&&!trace){
     const landing=new Set()
     for(const e of grouped.values()){
       if(e.from!==start||rank.get(e.to)!==1||landing.has(e.to))continue
       landing.add(e.to)
       const p=coord.get(e.to)
       const text=el('text',{x:p.x,y:p.y-9,'text-anchor':'middle','font-size':10.5,'font-weight':600,fill:'#325f4d',
         stroke:'#fafbf8','stroke-width':4,'paint-order':'stroke'})
       text.textContent=e.labels.join(' / ')
     }
   }
   for(const id of queue){
     const {x,y,w,h}=coord.get(id),n=data.nodes[id],g=el('g',{class:'node',tabindex:0,role:'button','aria-label':id+' '+n.title})
     g.dataset.id=id
     const fo=el('foreignObject',{x:x-w/2,y,width:w,height:h},g),card=add(fo,'div','','card '+n.type)
     add(card,'small',n.type==='decision'?id:n.module.toUpperCase()+' · '+n.type.toUpperCase());add(card,'span',n.title)
     g.onclick=()=>inspect(id);g.ondblclick=()=>focus(id);g.onkeydown=e=>{if(e.key==='Enter')inspect(id)}
   }
   if(reset){zoom=trace?1:Math.max(.7,Math.min(1,$('viewport').clientWidth/canvasW))}
   dimensions()
   if(reset){$('viewport').scrollLeft=Math.max(0,canvasW*zoom/2-$('viewport').clientWidth/2);$('viewport').scrollTop=0}
   inspect(rank.has(picked)?picked:start)
 }
 $('mode').onchange=() =>draw(true)
 $('module').onchange=()=>focus(moduleById[$('module').value].entry)
 for(const id of ['depth','exceptions'])$(id).onchange=()=>draw(true)
 $('back').onclick=()=>{if(history.length)focus(history.pop(),false)}
 $('more').onclick=()=>{zoom=Math.min(2.5,zoom*1.22);dimensions()}
 $('less').onclick=()=>{zoom=Math.max(.07,zoom/1.22);dimensions()}
 $('fit').onclick=()=>{zoom=Math.min(1.5,$('viewport').clientWidth/canvasW);dimensions()}
 if(address.get('view')==='trace'||data.initial==='IN.02')document.getElementById("mode").value="trace"
 draw(true)
}



