/* Site navigation, scroll indicator and project filters. */
(() => {
  const menu=document.querySelector('.menu'), nav=document.querySelector('nav');
  const links=[...nav.querySelectorAll('a[href^="#"]')];
  const sections=links.map(link=>({link,section:document.getElementById(link.hash.slice(1))})).filter(x=>x.section);
  const closeMenu=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  links.forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
  let ticking=false;
  function updateScroll(){
    const max=document.documentElement.scrollHeight-innerHeight;
    document.querySelector('#progress').style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;
    let current=sections[0];
    for(const item of sections) if(item.section.getBoundingClientRect().top<=Math.min(180,innerHeight*.3)) current=item;
    if(max>0&&scrollY>=max-4) current=sections.at(-1);
    sections.forEach(({link})=>{if(link===current?.link)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    ticking=false;
  }
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateScroll);}},{passive:true});
  addEventListener('resize',()=>{if(innerWidth>900)closeMenu();updateScroll();});
  const filters=[...document.querySelectorAll('.filter')], projects=[...document.querySelectorAll('.project')];
  filters.forEach(button=>button.addEventListener('click',()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    projects.forEach(card=>{card.hidden=button.dataset.filter!=='All'&&card.dataset.category!==button.dataset.filter;});
    const count=projects.filter(p=>!p.hidden).length;
    document.getElementById('project-filter-status').textContent=`Showing ${count} of ${projects.length} projects`;
    updateScroll();
  }));
  updateScroll();
})();
