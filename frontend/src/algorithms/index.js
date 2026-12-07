export function scheduleCPU(input, algorithm='fcfs', quantum=2){
 if(!Array.isArray(input)||!input.length) throw new Error('Add at least one process.');
 const ps=input.map((p,i)=>{const arrival=Number(p.arrival),burst=Number(p.burst),priority=Number(p.priority??0);return {id:String(p.id||`P${i+1}`),arrival,burst,priority,remaining:burst,first:null,completion:0};});
 if(ps.some(p=>!Number.isFinite(p.arrival)||p.arrival<0)) throw new Error('Arrival time must be a non-negative number.');
 if(ps.some(p=>!Number.isFinite(p.burst)||p.burst<=0)) throw new Error('Burst time must be a positive number.');
 if(ps.some(p=>!Number.isFinite(p.priority))) throw new Error('Priority must be a valid number.');
 if(algorithm==='rr'&&(!Number.isFinite(Number(quantum))||Number(quantum)<=0)) throw new Error('Time quantum must be a positive number.');
 const timeline=[]; let time=0, done=0, guard=0;
 const add=(p,start,end)=>{if(end>start)timeline.push({id:p?.id||'Idle',start,end});};
 if(algorithm==='fcfs'||algorithm==='sjf'||algorithm==='priority'){
  while(done<ps.length&&guard++<10000){const ready=ps.filter(p=>p.remaining>0&&p.arrival<=time);if(!ready.length){const next=Math.min(...ps.filter(p=>p.remaining>0).map(p=>p.arrival));add(null,time,next);time=next;continue;}
   ready.sort((a,b)=>algorithm==='fcfs'?(a.arrival-b.arrival||ps.indexOf(a)-ps.indexOf(b)):algorithm==='sjf'?(a.burst-b.burst||a.arrival-b.arrival):(a.priority-b.priority||a.arrival-b.arrival));
   const p=ready[0];p.first??=time;const start=time;time+=p.remaining;p.remaining=0;p.completion=time;done++;add(p,start,time);
  }
 } else if(algorithm==='rr'){
  const q=Number(quantum), sorted=[...ps].sort((a,b)=>a.arrival-b.arrival);let idx=0,queue=[];
  while(done<ps.length&&guard++<100000){if(!queue.length&&idx<sorted.length&&time<sorted[idx].arrival){add(null,time,sorted[idx].arrival);time=sorted[idx].arrival;}while(idx<sorted.length&&sorted[idx].arrival<=time)queue.push(sorted[idx++]);if(!queue.length)continue;const p=queue.shift();p.first??=time;const start=time,run=Math.min(q,p.remaining);time+=run;p.remaining-=run;add(p,start,time);while(idx<sorted.length&&sorted[idx].arrival<=time)queue.push(sorted[idx++]);if(p.remaining>0)queue.push(p);else{p.completion=time;done++;}}
 } else throw new Error('Unsupported CPU scheduling algorithm.');
 const rows=ps.map(p=>({id:p.id,arrival:p.arrival,burst:p.burst,priority:p.priority,completion:p.completion,turnaround:p.completion-p.arrival,waiting:p.completion-p.arrival-p.burst,response:p.first-p.arrival}));
 return {timeline,rows,averages:{waiting:avg(rows,'waiting'),turnaround:avg(rows,'turnaround'),response:avg(rows,'response')},makespan:time};
}
const avg=(a,k)=>a.reduce((s,x)=>s+x[k],0)/a.length;
export function replacePages(refs,frameCount,algorithm='fifo'){
 if(!Array.isArray(refs)||!refs.length) throw new Error('Enter at least one page reference.');
 const count=Number(frameCount);
 if(!Number.isInteger(count)||count<1||count>100) throw new Error('Frame count must be an integer between 1 and 100.');
 if(!['fifo','lru','optimal'].includes(algorithm)) throw new Error('Unsupported page replacement algorithm.');
 if(refs.some(page=>!Number.isInteger(Number(page))||Number(page)<0)) throw new Error('Page references must be non-negative integers.');
 refs=refs.map(String);
 const frames=Array(count).fill(null),last=new Map(),queue=[],steps=[];let faults=0,hits=0;
 refs.forEach((page,i)=>{page=String(page);let hit=frames.includes(page),victim=null,slot=frames.indexOf(null);
  if(hit){hits++;last.set(page,i);}else{faults++;if(slot<0){if(algorithm==='fifo'){victim=queue.shift();slot=frames.indexOf(victim);}else if(algorithm==='lru'){victim=frames.reduce((a,b)=>last.get(a)<last.get(b)?a:b);slot=frames.indexOf(victim);}else if(algorithm==='optimal'){victim=frames.reduce((a,b)=>{const na=refs.slice(i+1).indexOf(a),nb=refs.slice(i+1).indexOf(b);return (na<0?Infinity:na)>(nb<0?Infinity:nb)?a:b;});slot=frames.indexOf(victim);} }
   frames[slot]=page;if(algorithm==='fifo')queue.push(page);last.set(page,i);
  }
  steps.push({index:i+1,page,hit,frames:[...frames],victim});
 });
 return {steps,faults,hits,hitRatio:refs.length?hits/refs.length:0,faultRatio:refs.length?faults/refs.length:0};
}
export function bankersAlgorithm(available,allocation,max){
 const n=allocation.length,m=available.length;if(!n||max.length!==n||allocation.some(r=>r.length!==m)||max.some(r=>r.length!==m))throw new Error('Allocation and Max matrices must have the same process/resource dimensions as Available.');
 if(!m||available.some(v=>!Number.isInteger(v)||v<0)||allocation.some(r=>r.some(v=>!Number.isInteger(v)||v<0))||max.some(r=>r.some(v=>!Number.isInteger(v)||v<0)))throw new Error('Resource counts must be non-negative integers.');
 const need=max.map((r,i)=>r.map((v,j)=>v-allocation[i][j]));if(need.some(r=>r.some(v=>v<0)))throw new Error('Max cannot be smaller than Allocation.');
 let work=[...available],finish=Array(n).fill(false),sequence=[],steps=[];let progress=true;
 while(progress){progress=false;for(let i=0;i<n;i++){if(!finish[i]&&need[i].every((v,j)=>v<=work[j])){const before=[...work];work=work.map((v,j)=>v+allocation[i][j]);finish[i]=true;sequence.push(`P${i}`);steps.push({process:`P${i}`,before,need:[...need[i]],after:[...work]});progress=true;}}}
 return {safe:finish.every(Boolean),sequence,need,steps,remaining:finish.map((v,i)=>v?null:`P${i}`).filter(Boolean)};
}
export function allocateMemory(partitions,processes,method='first'){
 if(!Array.isArray(partitions)||!partitions.length||!Array.isArray(processes)||!processes.length)throw new Error('Enter at least one partition and one process size.');
 if(partitions.some(v=>!Number.isFinite(Number(v))||Number(v)<0)||processes.some(v=>!Number.isFinite(Number(v))||Number(v)<=0))throw new Error('Partition sizes must be non-negative and process sizes must be positive numbers.');
 if(!['first','best','worst'].includes(method))throw new Error('Unsupported memory allocation strategy.');
 const free=partitions.map(Number),result=[];processes.forEach((size,i)=>{let candidates=free.map((v,j)=>({v,j})).filter(x=>x.v>=size);let chosen=null;if(candidates.length){if(method==='best')chosen=candidates.reduce((a,b)=>a.v<b.v?a:b);else if(method==='worst')chosen=candidates.reduce((a,b)=>a.v>b.v?a:b);else chosen=candidates[0];free[chosen.j]-=size;}result.push({process:`P${i+1}`,size,partition:chosen?chosen.j+1:null,remaining:chosen?free[chosen.j]:null});});return {result,free};
}
