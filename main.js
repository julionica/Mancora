
// Menú móvil accesible
const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
btn?.addEventListener('click', ()=>{
  const open = menu.style.display === 'block';
  menu.style.display = open ? 'none' : 'block';
  btn.setAttribute('aria-expanded', String(!open));
});

// Contacto sin backend: abre mailto
document.getElementById('contactForm')?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const nombre = encodeURIComponent(fd.get('nombre'));
  const correo = encodeURIComponent(fd.get('email'));
  const mensaje = encodeURIComponent(fd.get('mensaje'));
  const body = `Nombre: ${decodeURIComponent(nombre)}%0D%0AEmail: ${decodeURIComponent(correo)}%0D%0A%0D%0A${decodeURIComponent(mensaje)}`;
  window.location.href = `mailto:contacto@mancoranikkei.miami?subject=Consulta%20web%20-%20Máncora&body=${body}`;
});
