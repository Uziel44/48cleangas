const WHATSAPP = '5493541375835';

// Formulario que arma el mensaje de WhatsApp
const formulario = document.getElementById('formulario');

function validar(campo) {
  const vacio = !campo.value.trim();
  campo.setAttribute('aria-invalid', String(vacio));
  document.getElementById(campo.getAttribute('aria-describedby')).hidden = !vacio;
  return !vacio;
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const { nombre, zona, problema } = formulario.elements;
  const invalidos = [nombre, problema].filter((campo) => !validar(campo));
  if (invalidos.length) {
    invalidos[0].focus();
    return;
  }

  const lineas = [
    `Hola Claudio, soy ${nombre.value.trim()}.`,
    zona.value.trim() && `Estoy en ${zona.value.trim()}.`,
    problema.value.trim(),
  ].filter(Boolean);

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join('\n'))}`, '_blank', 'noopener');
});

formulario.addEventListener('input', (evento) => {
  if (evento.target.getAttribute('aria-invalid') === 'true') validar(evento.target);
});

// Carrusel de videos
const pista = document.getElementById('pista');
const flechas = document.querySelectorAll('.flecha');

function actualizarFlechas() {
  const fin = pista.scrollWidth - pista.clientWidth;
  flechas.forEach((flecha) => {
    flecha.disabled = flecha.dataset.dir === '-1' ? pista.scrollLeft <= 4 : pista.scrollLeft >= fin - 4;
  });
}

flechas.forEach((flecha) => {
  flecha.addEventListener('click', () => {
    const paso = pista.firstElementChild.offsetWidth + parseFloat(getComputedStyle(pista).columnGap);
    pista.scrollBy({ left: paso * Number(flecha.dataset.dir) });
  });
});

pista.addEventListener('scroll', actualizarFlechas, { passive: true });
window.addEventListener('resize', actualizarFlechas);
actualizarFlechas();
