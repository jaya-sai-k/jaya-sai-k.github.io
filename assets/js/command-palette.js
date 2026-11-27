/* Native dialog with keyboard navigation and safe, fixed destinations. */
(() => {
  const dialog=document.getElementById('command-dialog'),search=document.getElementById('command-search'),results=document.getElementById('command-results'),trigger=document.querySelector('.command-trigger');
  const commands=[['Home','#home'],['About','#about'],['Technical expertise','#skills'],['Experience','#experience'],['Projects','#projects'],['Contact','#contact'],['GitHub profile','https://github.com/jaya-sai-k'],['LinkedIn profile','https://www.linkedin.com/in/jaykotamsetti/']];
  function render(){results.replaceChildren();const q=search.value.toLowerCase().trim();for(const [label,url] of commands.filter(([label])=>label.toLowerCase().includes(q))){const a=document.createElement('a');a.className='command-option';a.href=url;a.textContent=label;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}a.addEventListener('click',()=>dialog.close());results.append(a);}if(!results.children.length)results.textContent='No matching commands.';}
  function open(){if(dialog.open)return;search.value='';render();dialog.showModal();search.focus();}
  trigger.addEventListener('click',open);document.getElementById('command-close').addEventListener('click',()=>dialog.close());
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.open?dialog.close():open();}});
  search.addEventListener('input',render);
  dialog.addEventListener('keydown',e=>{const options=[...results.querySelectorAll('a')],i=options.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(options.length)options[(i<0?(e.key==='ArrowDown'?0:options.length-1):(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length)].focus();}else if(e.key==='Enter'&&document.activeElement===search&&options.length){e.preventDefault();options[0].click();}});
})();
