/* One-shot, reduced-motion-aware animations. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Set();
  function animate(el, frames, options) {
    if (!el || motion.matches || !el.animate) return;
    const a = el.animate(frames, { easing: 'cubic-bezier(.22,1,.36,1)', ...options });
    active.add(a);
    a.finished.then(() => active.delete(a), () => active.delete(a));
  }
  const reveal = (el, delay=0, duration=280) => animate(el,
    [{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],
    {duration,delay:Math.min(delay,100),fill:'backwards'});
  const hero = document.querySelectorAll('.hero > div:first-child > :not(h1)');
  hero.forEach((el,i)=>reveal(el,i*35,320));
  const visual = document.querySelector('.visual');
  if (!motion.matches) visual?.classList.add('motion-ready');
  if ('IntersectionObserver' in window && !motion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.filter(e=>e.isIntersecting).forEach((e,i)=>{observer.unobserve(e.target);reveal(e.target,i*25);});
    },{threshold:.1});
    document.querySelectorAll('.content .section-title,.skill,.project,.focus article,#career details,.lab-card,.contact > *').forEach(el=>observer.observe(el));
  }
  document.querySelectorAll('#career details').forEach(d=>d.addEventListener('toggle',()=>{
    if(d.open) animate(d.querySelector('.detailbody'),[{opacity:.5,transform:'translateY(-4px)'},{opacity:1,transform:'translateY(0)'}],{duration:200});
  }));
  document.addEventListener('architecture:select',()=>animate(document.querySelector('.visual-info'),[{opacity:.65},{opacity:1}],{duration:180}));
  motion.addEventListener('change',()=>{if(motion.matches){active.forEach(a=>a.cancel());visual?.classList.remove('motion-ready');}});
})();
