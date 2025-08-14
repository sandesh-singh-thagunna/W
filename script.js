// ===== Travel Nepal – Interactions =====
document.addEventListener('DOMContentLoaded', () => {
  // --- Theme toggle (localStorage) ---
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  const themeBtn = document.getElementById('themeToggle');
  themeBtn?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
  });

  // --- Mobile nav ---
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  burger?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // --- Hero slider ---
  const slides = document.querySelectorAll('.slide');
  let i = 0;
  function showSlide(idx){ slides.forEach((s,j)=>s.classList.toggle('active', j===idx)); }
  if (slides.length) {
    showSlide(0);
    setInterval(()=>{ i=(i+1)%slides.length; showSlide(i); }, 4600);
  }

  // --- Scroll Reveal (IntersectionObserver) ---
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold: 0.14}) : null;

  document.querySelectorAll('.reveal, .card, .gallery img').forEach(el=>{
    io ? io.observe(el) : el.classList.add('in');
  });

  // --- Contact form validation ---
  const form = document.getElementById('contact-form');
  const msg  = document.getElementById('form-success');

  function setErr(el, text=''){
    const e = el?.parentElement?.querySelector('.error');
    if(e) e.textContent = text;
  }
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v||'').trim());

  if(form){
    form.addEventListener('submit', (e)=>{
      let ok = true;
      msg.style.display = 'none';

      const { name, email, phone, date, travelers, message } = form;

      if(name.value.trim().length < 3){ setErr(name,'Enter at least 3 characters'); ok=false; } else setErr(name);
      if(!isEmail(email.value)){ setErr(email,'Enter a valid email'); ok=false; } else setErr(email);
      if(phone.value && !/^\+?[0-9\- ]{7,15}$/.test(phone.value.trim())){ setErr(phone,'Enter a valid phone'); ok=false; } else setErr(phone);
      if(!date.value){ setErr(date,'Choose a date'); ok=false; } else setErr(date);
      if(!travelers.value || parseInt(travelers.value) < 1){ setErr(travelers,'Minimum 1 person'); ok=false; } else setErr(travelers);
      if(message.value.trim().length < 10){ setErr(message,'Tell us a little more (10+ chars)'); ok=false; } else setErr(message);

      if(!ok){ e.preventDefault(); return; }

      // Demo only
      e.preventDefault();
      msg.style.display = 'block';
      form.reset();
      window.scrollTo({top: form.offsetTop - 100, behavior:'smooth'});
    });
  }
});
