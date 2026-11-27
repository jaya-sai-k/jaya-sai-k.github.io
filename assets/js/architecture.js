/* Interactive reference architecture and deterministic execution simulator. */
(() => {
  const $ = id => document.getElementById(id);
  const panel = document.querySelector('.visual');
  if (!panel) return;
  const nodes = [...panel.querySelectorAll('.node')];
  const scenario = $('arch-scenario'), next = $('arch-next'), reset = $('arch-reset');
  const log = $('arch-log'), status = $('arch-status'), progress = $('arch-progress');
  const retries = $('arch-retries'), inspector = $('arch-json');
  const title = $('node-title'), desc = $('node-desc');
  if (nodes.length !== 6 || ![scenario,next,reset,log,status,progress,retries,inspector,title,desc].every(Boolean)) return;

  const svg = panel.querySelector('svg');
  const edge = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  edge.setAttribute('class', 'execution-edge');
  edge.setAttribute('aria-hidden', 'true');
  svg.insertBefore(edge, nodes[0]);

  // Illustrative transitions in the existing 460 x 324 SVG.
  const paths = {
    '0-1': 'M230 69V104',
    '1-2': 'M230 156V180H88V205',
    '1-3': 'M230 156V205',
    '2-1': 'M88 205V180H230V156',
    '2-3': 'M88 205V180H230V205',
    '3-4': 'M230 205V180H372V205',
    '4-5': 'M372 253V269H230V285',
    '1-5': 'M230 156V180H372V205M372 253V269H230V285'
  };
  const step = (node, name, message, state = 'running', json = null) => ({node,name,message,state,json});
  const auth = step(0,'Authenticate request','Synthetic identity and session validated.');
  const plan = step(1,'Plan workflow','State initialized; workflow and tool selected.');
  const retrieval = step(2,'Retrieve evidence','Approved synthetic policy records retrieved; evidence attached.');
  const tool = step(3,'Execute MCP tool','Authorized read-only tool returned a valid result.','running',{
    jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'lookup_policy',arguments:{policy_id:'DEMO-001'}}
  });
  const model = step(4,'Generate response','Simulated model gateway prepares a grounded response.');
  const done = step(5,'Validate and audit','Schema and evidence checks passed; simulated audit event recorded.','success');
  const flows = {
    success:[auth,plan,retrieval,tool,model,done],
    approval:[auth,plan,retrieval,step(1,'Approval required','A sensitive action is paused. Select Approve or Reject.','approval'),
      step(3,'Execute approved tool','Simulated approval recorded; authorized tool executed.','running',{
        jsonrpc:'2.0',id:2,method:'tools/call',params:{name:'submit_review',arguments:{review_id:'DEMO-002'}}
      }),model,done],
    retry:[auth,plan,retrieval,step(3,'Tool timeout','Simulated timeout; retry budget allows one additional attempt.','retry'),
      step(3,'Controlled retry','Retry attempt 1 succeeds; result validated.','running',{demo:true,attempt:1,result:'success'}),model,done],
    denied:[auth,step(1,'Authorization denied','Required permission is missing. The tool is not invoked.','denied'),
      step(5,'Safe termination','Denial recorded; no tool or model call made.','blocked')]
  };
  const reject = $('arch-reject');
  let cursor = -1, rejected = false;
  const history = [];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function select(node, notify = true){
    nodes.forEach(n => { n.classList.toggle('active',n===node); n.setAttribute('aria-pressed',String(n===node)); });
    title.textContent=node.dataset.title;
    desc.textContent=node.dataset.desc;
    if(notify) document.dispatchEvent(new Event('architecture:select'));
  }
  nodes.forEach(n => {
    n.setAttribute('aria-pressed',String(n.classList.contains('active')));
    n.addEventListener('click',()=>select(n));
    n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(n);}});
  });

  function render(){
    const flow = flows[scenario.value], current = history.at(-1);
    const finished = rejected || cursor === flow.length-1;
    const state = current?.state || 'ready';
    status.textContent = ({ready:'Ready',running:'Running',approval:'Awaiting approval',retry:'Retry pending',success:'Success',denied:'Denied',blocked:'Blocked'})[state];
    status.dataset.state=state;
    progress.textContent = `${history.length}/${rejected ? history.length : flow.length}`;
    retries.textContent = String(history.filter(s=>s.name==='Controlled retry').length);
    log.textContent = history.length ? history.map((s,i)=>`[${String(i+1).padStart(2,'0')}] ${s.name}: ${s.message}`).join('\n') : 'Ready. Choose a scenario and execute the first step.';
    log.scrollTop = log.scrollHeight;
    const sample = [...history].reverse().find(s=>s.json)?.json;
    inspector.textContent = sample ? JSON.stringify(sample,null,2) : '// No tool request generated yet.';
    nodes.forEach((node,i)=>{
      node.classList.toggle('executed',history.slice(0,-1).some(s=>s.node===i));
      node.classList.toggle('executing',current?.node===i);
      if(current?.node===i) node.dataset.executionState=state;
      else delete node.dataset.executionState;
    });
    if(current){
      select(nodes[current.node],false);
      title.textContent=current.name;
      desc.textContent=current.message;
    } else select(nodes[1],false);
    const previous=history.at(-2);
    // Never depict a denied operation as passing through a tool/model node.
    edge.setAttribute('d',previous && state!=='blocked' ? paths[`${previous.node}-${current.node}`] || '' : '');
    if(edge.getAttribute('d') && !motion.matches && edge.animate){
      edge.getAnimations().forEach(a=>a.cancel());
      edge.animate([{opacity:0},{opacity:1}],{duration:250});
    }
    next.disabled=finished;
    next.textContent=finished?'Execution complete':state==='approval'?'Approve & continue':state==='retry'?'Retry tool':cursor===-1?'Execute workflow':'Next execution step';
    if(reject) reject.hidden=state!=='approval';
  }
  function clear(){cursor=-1;rejected=false;history.length=0;render();}
  next.addEventListener('click',()=>{
    if(next.disabled)return;
    const flow=flows[scenario.value];
    if(cursor+1<flow.length){history.push(flow[++cursor]);render();}
  });
  reject?.addEventListener('click',()=>{
    if(history.at(-1)?.state!=='approval')return;
    rejected=true;
    history.push(step(5,'Approval rejected','Workflow stopped. Sensitive tool was not invoked.','blocked'));
    render();
  });
  reset.addEventListener('click',clear);
  scenario.addEventListener('change',clear);
  clear();
})();