// small interactive helpers
document.addEventListener('DOMContentLoaded',function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if(navToggle && siteNav){
    navToggle.addEventListener('click', ()=>{
      const shown = siteNav.style.display === 'flex';
      siteNav.style.display = shown ? 'none' : 'flex';
    });
  }

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks! This demo form doesn\'t send messages. Email me at you@example.com');
      form.reset();
    });
  }
});
