// ============================================================
// Theme (dark / light) — respects system preference,
// manual toggle held in memory for the session.
// ============================================================
(function(){
  const root = document.documentElement;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');

  function applyToggleButtons(){
    document.querySelectorAll('.theme-toggle').forEach(btn=>{
      btn.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'dark');
    });
  }
  applyToggleButtons();

  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.theme-toggle');
    if(!btn) return;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    applyToggleButtons();
  });
})();

// ============================================================
// Mobile nav
// ============================================================
(function(){
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if(!toggle || !links) return;
  toggle.addEventListener('click', ()=>{
    links.classList.toggle('open');
    const isOpen = links.classList.contains('open');
    toggle.setAttribute('aria-expanded', isOpen);
    toggle.innerHTML = isOpen
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  });
  links.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> links.classList.remove('open')));
})();

// ============================================================
// Scroll reveal
// ============================================================
(function(){
  const items = document.querySelectorAll('.fade-up');
  if(!items.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .15 });
  items.forEach(el=> io.observe(el));
})();

// ============================================================
// Active nav link (by current file name)
// ============================================================
(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });
})();

// ============================================================
// Contact form (static demo — no backend)
// ============================================================
(function(){
  const form = document.querySelector('#contact-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const note = form.querySelector('.form-note');
    btn.textContent = 'تم الإرسال ✓';
    btn.disabled = true;
    if(note){ note.textContent = 'شكراً لتواصلك معنا، سيقوم فريقنا بالرد خلال 24 ساعة.'; note.style.color = 'var(--accent)'; }
    form.reset();
  });
})();
