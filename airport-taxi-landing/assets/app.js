const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger?.addEventListener('click', () => {
  const isHidden = mobileNav.hasAttribute('hidden');
  if (isHidden) mobileNav.removeAttribute('hidden');
  else mobileNav.setAttribute('hidden','');
});

document.querySelectorAll('#mobileNav a').forEach(a=>{
  a.addEventListener('click', ()=> mobileNav.setAttribute('hidden',''));
});

const form = document.getElementById('bookingForm');
form?.addEventListener('submit',(e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  alert('Demo submitted!\n\n' + JSON.stringify(data,null,2));
  form.reset();
});
