/* Deterministic synthetic-data demonstrations. No remote services. */
(() => {
  const $=id=>document.getElementById(id);
  const scenarios={
    success:[['Validate request','Request authorized.'],['Plan workflow','Selected a read-only tool.'],['Retrieve evidence','Approved evidence retrieved.'],['Execute tool','Tool returned a valid response.'],['Validate output','Schema and evidence checks passed.'],['Return result','Completed.']],
    approval:[['Validate request','Request authorized.'],['Plan workflow','Sensitive action selected.'],['Retrieve evidence','Supporting evidence retrieved.'],['Human approval','Paused at approval gate.'],['Resume execution','Simulated approval granted; tool executed.'],['Return result','Completed with approval.']],
    retry:[['Validate request','Request authorized.'],['Plan workflow','Tool selected.'],['Execute tool','Simulated timeout.'],['Controlled retry','Retry budget permits one retry.'],['Validate output','Retry succeeded; output validated.'],['Return result','Recovered and completed.']],
    denied:[['Validate request','Identity validated.'],['Authorize operation','Required permission missing.'],['Stop execution','Tool not invoked; safe denial returned.']]
  };
  let step=0;
  function renderAgent(){
    const path=scenarios[$('agent-scenario').value]; $('agent-steps').replaceChildren();
    path.forEach(([name],i)=>{const li=document.createElement('li');li.textContent=name;li.dataset.state=i<step?'done':'pending';$('agent-steps').append(li);});
    $('agent-log').textContent=step?path.slice(0,step).map(([name,msg],i)=>`[${String(i+1).padStart(2,'0')}] ${name}: ${msg}`).join('\n'):'Ready to execute.';
    $('agent-next').disabled=step===path.length;
    $('agent-next').textContent=step===path.length?'Execution complete':'Execute next step';
  }
  $('agent-next').addEventListener('click',()=>{step=Math.min(step+1,scenarios[$('agent-scenario').value].length);renderAgent();});
  function resetAgent(){step=0;renderAgent();}
  $('agent-scenario').addEventListener('change',resetAgent);$('agent-reset').addEventListener('click',resetAgent);renderAgent();
  const corpus=[{id:'S1',title:'Tool retry policy',text:'Tool timeouts allow at most two retries. Use exponential backoff and stop when the retry budget is exhausted.'},{id:'S2',title:'Human approval policy',text:'Sensitive write operations require human approval before execution. Read-only operations may proceed if authorized.'},{id:'S3',title:'Retrieval access policy',text:'Retrieve only documents permitted by the user role. Apply metadata filters before ranking and cite the selected evidence.'},{id:'S4',title:'Output validation policy',text:'Validate the response against its JSON schema. If evidence is missing, abstain rather than inventing an answer.'}];
  const stop=new Set('a an the is are to for of in and or what how many can should do does i it on by be at when with'.split(' '));
  const words=t=>new Set((t.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>!stop.has(w)));
  function retrieve(){
    const query=words($('rag-query').value),out=$('rag-results');out.replaceChildren();
    const ranked=corpus.map(d=>({...d,score:[...query].filter(w=>words(d.title+' '+d.text).has(w)).length})).filter(d=>d.score>0).sort((a,b)=>b.score-a.score);
    if(!ranked.length){out.textContent='Abstain: no matching evidence. Try “human approval” or “tool retries”.';return;}
    const note=document.createElement('p');note.textContent='Evidence ranked by exact keyword overlap. A match is not proof that it fully answers the question.';out.append(note);
    ranked.slice(0,2).forEach(d=>{const article=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('span');title.textContent=`[${d.id}] ${d.title} · ${d.score} matching terms`;body.textContent=d.text;article.append(title,body);out.append(article);});
  }
  $('rag-run').addEventListener('click',retrieve);$('rag-query').addEventListener('keydown',e=>{if(e.key==='Enter')retrieve();});$('rag-reset').addEventListener('click',()=>{$('rag-query').value='How many tool retries are allowed?';retrieve();});retrieve();
  const samples=[[.97,1],[.91,1],[.85,0],[.78,1],[.71,1],[.65,0],[.61,1],[.56,0],[.48,1],[.43,0],[.37,1],[.31,0],[.26,0],[.17,0],[.12,1],[.04,0]];
  const percent=(n,d)=>d?`${(100*n/d).toFixed(1)}%`:'N/A';
  function cells(id,values){const target=$(id);target.replaceChildren();for(const [label,value] of values){const cell=document.createElement('div'),v=document.createElement('strong');v.textContent=value;cell.append(v,document.createTextNode(label));target.append(cell);}}
  function evaluate(){
    const t=Number($('ml-threshold').value);$('threshold-value').textContent=t.toFixed(2);
    let tp=0,tn=0,fp=0,fn=0;for(const [p,y] of samples){if(p>=t){if(y)tp++;else fp++;}else{if(y)fn++;else tn++;}}
    cells('ml-matrix',[['True positive',tp],['False positive',fp],['False negative',fn],['True negative',tn]]);
    cells('ml-metrics',[['Precision',percent(tp,tp+fp)],['Recall',percent(tp,tp+fn)],['F1',percent(2*tp,2*tp+fp+fn)],['Accuracy',percent(tp+tn,samples.length)]]);
    $('ml-note').textContent=`${samples.length} synthetic samples · predicted positive when score ≥ threshold. N/A means the denominator is zero.`;
  }
  $('ml-threshold').addEventListener('input',evaluate);$('ml-reset').addEventListener('click',()=>{$('ml-threshold').value=.5;evaluate();});evaluate();
})();
