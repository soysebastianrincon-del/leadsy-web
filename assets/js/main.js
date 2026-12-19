(() => {
  // ID de medición de Google Analytics (propiedad "Leadsy" en la cuenta Since).
  const GA_ID = 'G-1VW5YD4VB0';
  const CK = 'leadsy_cookies';

  /* ---------- Menú ---------- */
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menu-btn');
  const onScroll = () => nav.classList.toggle('solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  document.querySelectorAll('#nav-links a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Cookies y Analytics ---------- */
  const box = document.getElementById('cookies');
  let gaLoaded = false;
  const loadGA = () => {
    if (gaLoaded || !GA_ID) return;
    gaLoaded = true;
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
  };
  const choice = localStorage.getItem(CK);
  if (choice === 'si') loadGA(); else if (!choice) box.classList.add('show');
  document.getElementById('ck-yes').addEventListener('click', () => { localStorage.setItem(CK, 'si'); box.classList.remove('show'); loadGA(); });
  document.getElementById('ck-no').addEventListener('click', () => {
    localStorage.setItem(CK, 'no'); box.classList.remove('show');
    if (gaLoaded) location.reload(); // quita Analytics si ya estaba cargado
  });
  document.getElementById('cookie-open').addEventListener('click', () => box.classList.add('show'));

  // Eventos: clics en WhatsApp / "Agenda una demo" (sin datos personales)
  document.querySelectorAll('[data-ev]').forEach(el => el.addEventListener('click', () => {
    if (window.gtag && gaLoaded) gtag('event', 'click_whatsapp', { ubicacion: el.dataset.ev });
  }));

  document.getElementById('yr').textContent = new Date().getFullYear();

  /* ---------- Movimiento ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // Entrada del hero
  gsap.from('.h-anim', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.1 });
  gsap.from('.h-frame', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.35 });

  // Secciones
  gsap.utils.toArray('.rv').forEach(el => gsap.from(el, {
    y: 32, opacity: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%', once: true }
  }));
  gsap.utils.toArray('.rv-group').forEach(g => gsap.from(g.children, {
    y: 24, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform',
    scrollTrigger: { trigger: g, start: 'top 85%', once: true }
  }));

  /* ---------- Conversación del hero (efecto protagonista) ---------- */
  const chat = document.getElementById('chat');
  if (!chat) return; // solo existe en el inicio
  const msgs = [...chat.querySelectorAll('.msg')];
  const st = document.getElementById('st'), obj = document.getElementById('obj');
  const score = document.getElementById('score'), next = document.getElementById('next');
  const typing = document.createElement('div');
  typing.className = 'typing'; typing.innerHTML = '<i></i><i></i><i></i>';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const setLead = (cls, label, o, w, n) => {
    st.className = 'status ' + cls; st.textContent = label; obj.textContent = o;
    score.style.width = w; next.innerHTML = '<b>Siguiente paso</b>' + n;
  };
  const show = el => {
    el.style.display = '';
    chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' }); // la conversación avanza dentro de su caja, sin mover la página
    gsap.fromTo(el, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
  };

  let visible = false, running = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !running) loop(); }, { threshold: 0.3 }).observe(chat);

  async function loop() {
    running = true;
    while (visible) {
      msgs.forEach(m => (m.style.display = 'none'));
      chat.scrollTop = 0;
      setLead('', 'Nuevo', '—', '15%', 'Responder al cliente.');
      await wait(600);
      for (let i = 0; i < msgs.length; i++) {
        const out = msgs[i].classList.contains('out');
        if (out) { chat.appendChild(typing); show(typing); await wait(1100); typing.remove(); }
        chat.appendChild(msgs[i]); show(msgs[i]);
        if (i === 1) setLead('s2', 'Calificando', '—', '40%', 'Entender si busca vivir o invertir.');
        if (i === 2) setLead('s2', 'Calificando', 'Vivir', '62%', 'Ofrecer horarios de visita.');
        if (i === 5) setLead('s3', 'Visita agendada', 'Vivir', '82%', 'Visita sábado 10:00 a. m. Asesor notificado.');
        await wait(out ? 1400 : 1000);
      }
      await wait(5000);
    }
    running = false;
  }
})();

/* Pestañas accesibles (flechas, Inicio, Fin) */
document.querySelectorAll('[data-tabs]').forEach(box => {
  const tabs = [...box.querySelectorAll('[role=tab]')];
  const select = t => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).classList.toggle('off', !on);
    });
    t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      const nt = tabs[(n + tabs.length) % tabs.length];
      nt.focus(); select(nt);
    });
  });
});

/* Barra de temas en celular: aparece después de la portada y marca dónde va la persona */
(() => {
  const bar = document.getElementById('topics');
  if (!bar) return;
  const links = [...bar.querySelectorAll('a')];
  const secs = links.map(a => document.querySelector(a.getAttribute('href')));
  const hero = document.querySelector('main > section');
  const update = () => {
    bar.classList.toggle('show', hero.getBoundingClientRect().bottom < 80);
    let cur = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) cur = i; });
    links.forEach((a, i) => {
      const on = i === cur;
      if (on && !a.classList.contains('on')) a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      a.classList.toggle('on', on);
    });
  };
  addEventListener('scroll', update, { passive: true });
  update();
})();
