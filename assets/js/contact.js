/* Public Formspree submission identifier only, never a private API key. */
(() => {
  const form=document.getElementById('portfolio-message');if(!form)return;
  const button=form.querySelector('button[type=submit]'),status=document.getElementById('message-status');
  const configured=/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(form.getAttribute('action'));
  const show=(message,state='')=>{status.textContent=message;status.dataset.state=state;};
  button.disabled=!configured;
  show(configured?'':'The message form is not connected yet. Please use the direct email link.');
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(!configured||button.disabled)return;
    button.disabled=true;show('Sending your message…');
    try {
      const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if(response.ok){form.reset();show('Thank you! Your message was submitted successfully.','success');}
      else show('Your message could not be submitted. Please try again or use the direct email link.','error');
    }catch{show('Unable to reach the message service. Please try again or email me directly.','error');}
    finally{button.disabled=false;}
  });
})();
