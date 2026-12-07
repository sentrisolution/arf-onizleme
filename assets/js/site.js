(()=>{
const d=document,b=d.body,hdr=d.querySelector('.hdr');
const solid=()=>hdr&&hdr.classList.toggle('is-solid',scrollY>40);
solid();addEventListener('scroll',solid,{passive:true});

const burger=d.querySelector('.burger');
if(burger)burger.addEventListener('click',()=>{const o=b.classList.toggle('nav-open');burger.setAttribute('aria-expanded',o)});
d.querySelectorAll('.nav>ul>li.has-sub>a').forEach(a=>a.addEventListener('click',e=>{
  if(matchMedia('(max-width:1140px)').matches){e.preventDefault();a.parentElement.classList.toggle('open')}
}));
d.querySelectorAll('.nav .sub a').forEach(a=>a.addEventListener('click',()=>{b.classList.remove('nav-open');burger&&burger.setAttribute('aria-expanded','false')}));

// project filter
d.querySelectorAll('[data-filter]').forEach(wrap=>{
  const grid=d.querySelector(wrap.dataset.filter);
  wrap.addEventListener('click',e=>{
    const t=e.target.closest('.tab');if(!t)return;
    wrap.querySelectorAll('.tab').forEach(x=>{x.classList.toggle('is-on',x===t);x.setAttribute('aria-pressed',x===t)});
    const f=t.dataset.f;
    grid.querySelectorAll('.proj').forEach(p=>p.hidden=!(f==='all'||p.dataset.s===f));
  });
});

// form type switch + send via WhatsApp
d.querySelectorAll('.form').forEach(form=>{
  const seg=form.querySelector('.seg'),type=form.querySelector('[name=type]');
  if(seg)seg.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t)return;
    seg.querySelectorAll('button').forEach(x=>{x.classList.toggle('is-on',x===t);x.setAttribute('aria-pressed',x===t)});
    type.value=t.dataset.v;
    form.querySelectorAll('[data-only]').forEach(el=>el.hidden=el.dataset.only!==t.dataset.v);
  });
  if(location.hash==='#emekdasliq'&&seg){const c=seg.querySelector('[data-v="Əməkdaşlıq"]');c&&c.click()}
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const fd=new FormData(form),lines=['ARF sayt müraciəti: '+fd.get('type')];
    form.querySelectorAll('input,select,textarea').forEach(el=>{
      if(el.type==='hidden'||el.closest('[hidden]')||!el.value.trim())return;
      const l=form.querySelector('label[for="'+el.id+'"]');
      lines.push((l?l.textContent:el.name)+': '+el.value.trim());
    });
    open('https://wa.me/994552780055?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
  });
});

// reveal
const io='IntersectionObserver' in window&&new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));

// counters
const cnt=el=>{const to=+el.dataset.to,t0=performance.now(),dur=1400;const step=n=>{const p=Math.min((n-t0)/dur,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(step)};requestAnimationFrame(step)};
const io2='IntersectionObserver' in window&&new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){cnt(en.target);io2.unobserve(en.target)}}),{threshold:.6});
d.querySelectorAll('[data-to]').forEach(el=>io2&&io2.observe(el));
})();
