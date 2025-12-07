// Reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible')}
  })
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Modal lightbox for project images and avatar
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalClose = document.querySelector('.modal-close');
const projectImages = document.querySelectorAll('.project .thumb img');
projectImages.forEach(img=>{
  img.addEventListener('click', ()=>{
    modalImg.src = img.src;
    modalImg.alt = img.alt || '';
    modal.classList.add('active');
  });
});
// Avatar click
const avatarImg = document.querySelector('.avatar .avatar-img');
if(avatarImg){
  avatarImg.addEventListener('click', ()=>{
    modalImg.src = avatarImg.src;
    modalImg.alt = avatarImg.alt || '';
    modal.classList.add('active');
  });
}
modalClose && modalClose.addEventListener('click', ()=> modal.classList.remove('active'));
modal && modal.addEventListener('click', (e)=>{
  if(e.target === modal) modal.classList.remove('active');
});
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape') modal.classList.remove('active');
});

// Smooth scrolling fallback & nav link active state
const navLinks = document.querySelectorAll('nav .navlinks a');
navLinks.forEach(a=>{
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el){
      el.scrollIntoView({behavior:'smooth', block:'start'});
      setTimeout(()=>el.focus && el.focus(), 600);
    }
    e.preventDefault();
  });
});

// Optional: highlight nav based on scroll position
const sections = document.querySelectorAll('main section');
const navObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id = entry.target.id;
      navLinks.forEach(a=> a.style.opacity = (a.getAttribute('href') === '#'+id) ? '1' : '0.6');
    }
  })
},{threshold:0.4});
sections.forEach(s=>navObserver.observe(s));
