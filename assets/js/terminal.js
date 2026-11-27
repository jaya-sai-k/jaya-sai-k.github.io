(() => {
  const fallbackRoles = [
    'Senior AI / Agentic AI Engineer',
    'Senior AI/ML Engineer',
    'Senior Generative AI Engineer',
    'Senior Forward Deployed AI Engineer',
    'Senior Data Scientist',
    'Senior AI Data Engineer',
    'Senior Data Engineer',
    'Senior ML / MLOps Engineer',
    'Senior Full Stack Python AI Engineer',
    'Senior Agentic AI Platform Engineer',
    'Senior Applied AI Engineer',
    'Senior AI Developer',
    'Conversational AI / Agent Builder',
    'Python Developer',
    'Data Analytics Engineer',
    'Responsible AI & Governance',
    'AI Agent Security'
  ];

  const sourcedRoles = [...document.querySelectorAll('.role-list .tags span')]
    .map((el) => el.textContent.trim())
    .filter(Boolean);

  const roles = sourcedRoles.length ? sourcedRoles : fallbackRoles;
  const text = document.getElementById('role-text');
  const button = document.querySelector('.role-toggle');
  if (!roles.length || !text || !button) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let roleIndex = 0;
  let timer = null;
  let paused = false;
  let typing = false;
  const hold = 4200;
  const speed = 32;

  function clearRoleTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function canAnimate() {
    return !paused && !motion.matches && !document.hidden;
  }

  function renderCurrentRole() {
    text.textContent = roles[roleIndex];
  }

  function scheduleNextHold() {
    clearRoleTimer();
    if (!canAnimate()) return;
    timer = setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      typeRole(roles[roleIndex]);
    }, hold);
  }

  function typeRole(role) {
    clearRoleTimer();
    if (!canAnimate()) {
      renderCurrentRole();
      return;
    }

    typing = true;
    let charIndex = 0;
    text.textContent = '';

    const step = () => {
      if (!canAnimate()) {
        typing = false;
        renderCurrentRole();
        return;
      }
      charIndex += 1;
      text.textContent = role.slice(0, charIndex);
      if (charIndex < role.length) {
        timer = setTimeout(step, speed);
      } else {
        typing = false;
        scheduleNextHold();
      }
    };

    step();
  }

  function sync() {
    clearRoleTimer();
    button.hidden = motion.matches;
    if (typing && !canAnimate()) typing = false;
    renderCurrentRole();
    if (canAnimate()) scheduleNextHold();
  }

  button.addEventListener('click', () => {
    paused = !paused;
    button.textContent = paused ? '▶' : 'Ⅱ';
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Resume rotating job titles' : 'Pause rotating job titles');
    button.title = paused ? 'Resume rotating titles' : 'Pause rotating titles';
    sync();
  });

  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
})();
